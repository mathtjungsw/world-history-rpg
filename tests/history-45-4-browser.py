"""격리된 Chrome에서 198~202편의 완독 해설·탐구·출전·이어서 하기를 확인한다.
저장소 루트에서 실행하며 직전 배포본은 CHECK_BASE_COMMIT으로 바꾸고 빈 값으로 생략할 수 있다.
STORY_SCREENSHOTS에 저장할 경로를 지정하면 비교용 장면을 남긴다.
"""
import os
import json
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
            pass


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', int(os.environ.get('CHECK_PORT','8454'))), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(45000)
    page.set_default_navigation_timeout(90000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    page.goto(url)
    if version:
        assert version in page.content()
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    def resize(w,h):
        page.set_viewport_size(dict(width=w,height=h))

    names={'trinring': '가르친링', 'murongke': '모용각', 'ghorid': '고르의 무함마드', 'sonniali': '손니 알리', 'svyatoslav': '스뱌토슬라프 1세'}
    fixtures,save_keys=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      const fixtures={};
      for(const b of chronicles.slice(197,202)){
        const replay=(b.exercises??[]).map(s=>s.id).sort();
        const expected={trinring:'wuhai,yanqi,yinshi',ghorid:'gardez,lahore',sonniali:'bara,djondjo,kunta'};
        if(replay.join()!==(expected[b.id]??'')) throw Error(b.id+' 재현 목록 '+replay);
        fixtures[b.id]=Object.fromEntries(b.steps.filter(s=>s.battle).map(s=>[s.id,{
          turns:s.battle.win.find(w=>w.type==='after')?.turn??5,bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
        }]));
      }
      console.log(JSON.stringify([fixtures,Object.fromEntries(chronicles.slice(197,202).map(b=>[b.id,b.saveKey]))]));
    """]))
    assert set(fixtures)==set(names)
    assert [len(fixtures[h]) for h in names]==[6,18,23,21,18]
    assert [list(fixtures[h])[-1] for h in names]==['tsongkha','jinyong','jud','lastGurma','rapids']
    fields={
        'trinring':('qinghai','바람만 지나는 도랑','도랑에서 흙을','10%',['infantry-1','infantry-2']),
        'murongke':('liantai','숲 끝에 닿은 그림자','말 몇','한 차례',['infantry-1','infantry-2']),
        'ghorid':('tarainAgain','닿을 듯 멀어지는 활','코끼리 위에서','10%',['elephant-1','elephant-2']),
        'sonniali':('jenne','어제까지 밭이던 곳','젠네의 궁수가','한 차례',['archer-1','archer-2']),
        'svyatoslav':('storm','우박이 삼킨 노 소리','말이 물을','한 차례',['archer-1','cavalry-1']),
    }
    scenes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {storyInquiries} from './data/history/inquiry-story.js';
      import {trinringOutcomes as outcomes,trinringAftermath as aftermath} from './data/history/group-trinring.js';
      const acts={reviewResult:outcomes['trinring/qinghai'][0],reviewLine:aftermath['trinring/qinghai'][0][1]};
      for(const [hero,id] of [["trinring","wuhai"],["trinring","yanqi"],["trinring","yinshi"],["ghorid","gardez"],["ghorid","lahore"],["sonniali","bara"],["sonniali","djondjo"],["sonniali","kunta"],["trinring","pot"],["murongke","goldLeaf"],["ghorid","pomegranate"],["sonniali","calabash"],["svyatoslav","spearEars"]]) {
        const b=chronicles.find(b=>b.id===hero);
        const i=b.steps.findIndex(s=>s.id===id);
        const topic=storyInquiries[hero+'/'+id];
        acts[id]={hero,lines:b.steps[i].lines.flatMap(l=>[l.text,...(l.choices?.[0].reply??[]).map(r=>r.text)]),next:b.steps[i+1].id,
          question:topic[0],correct:topic[3],source:topic[4][0],href:topic[4][1]};
      }
      acts.reviewTitle=chronicles.find(b=>b.id==='trinring').steps.find(s=>s.id==='qinghai').name;
      const b=chronicles.find(b=>b.id==='trinring');
      const count=b.steps.filter(s=>s.battle).length;
      acts.replay=b.exercises.map((s,i)=>(count+i+1)+'. '+s.name);
      console.log(JSON.stringify(acts));
    """]))
    # 각 임무를 이긴 도전 직전의 누적 성장값으로 첫 턴을 넘긴다.
    print('PASS fixtures',flush=True)
    parties=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {officers} from './data/officers.js';
      import {simulate} from './tools/simulate.mjs';
      import {joinedRoster} from './src/battle/muster.js';
      import {rosterOf} from './src/battle/growth.js';
      const targets=JSON.parse(process.argv[1]), result={};
      for (const b of chronicles.filter(book=>targets[book.id])) {
        let roster={};
        for (const {id,battle} of b.steps.filter(s=>s.battle)) {
          roster=joinedRoster(battle,officers,roster);
          for (let i=0;;i++) {
            if (i>40) throw Error(b.id+'/'+id+' 40패 초과');
            const {state}=simulate(battle,roster);
            if (state.result==='win' && id===targets[b.id]) result[b.id]=roster;
            roster={...roster,...rosterOf(state)};
            if (state.result==='win') break;
          }
          if (id===targets[b.id]) break;
        }
      }
      console.log(JSON.stringify(result));
    """,json.dumps({h:v[0] for h,v in fields.items()})]))
    for hero,(step,*_) in fields.items():
        assert step in fixtures[hero] and hero in parties,step

    print('PASS parties',flush=True)
    def click(name):
        page.get_by_text(name,exact=True).first.click()

    def seed(hero,step,finished=False,after=False,party=None):
        page.evaluate("""([id,step,records,after,roster])=>{
            localStorage.clear();
            localStorage.setItem(id,JSON.stringify({
               version:1,step,introduced:step,battle:null,records,roster,savedAt:Date.now(),
               ...(after?{aftermath:step}:{})
            }));
        }""",[save_keys[hero],step,fixtures[hero] if finished else ({step:fixtures[hero][step]} if after else {}),after,party or {}])
        page.reload()
        page.get_by_text('장수 도감',exact=True).first.wait_for()

    def snapshot():
        return page.evaluate("()=>Object.fromEntries(Object.entries(localStorage).sort())")

    gallery={'previous','resume','yanqi','trinring2','trinringReview','wuhaiQuestion','yanqiQuestion','yinshiQuestion','gardezQuestion','lahoreQuestion','baraQuestion','djondjoQuestion','kuntaQuestion'}
    gallery.update(sid+suffix for sid in ['pot','goldLeaf','pomegranate','calabash','spearEars'] for suffix in ['','Question'])
    gallery.update(hero+kind for hero in fields for kind in ('Field','Map','Turn'))
    added=['maliAgain','yanu','ankand']
    gallery.update(step+kind for step in added for kind in ('Field','Map'))
    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ and name in gallery:
            assert page.viewport_size==dict(width=390,height=844)
            path=Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(parents=True,exist_ok=True)
            if name.endswith('Field'):
                page.wait_for_timeout(260)
                page.screenshot(path=path/(name+'.png'))
                name=name.removesuffix('Field')+'Map'
                # 휴대폰 비교에서 양쪽 부대와 양 끝 지형까지 함께 보이도록 전장 전체 배율로 찍는다.
                zoom=page.locator('#zoom-out')
                for _ in range(2):
                    if zoom.is_disabled():
                        break
                    zoom.click()
                    page.wait_for_timeout(300)
                expect(zoom).to_be_disabled()
            page.wait_for_timeout(240)
            page.screenshot(path=path/(name+'.png'))

    dialog=page.locator('.life-record[open]')
    next_line=page.locator('#next')
    def opening_lines():
        # 연속 전투에서는 출전 전에 이미 읽은 대사가 빠질 수 있다.
        page.locator('#next:visible, #overview:visible:enabled').first.wait_for()
        for _ in range(12):
            if not next_line.is_visible():
                break
            next_line.click()
        expect(page.locator('#overview')).to_be_enabled()

    def read_card(hero):
        expect(dialog.locator('h2')).to_have_text(names[hero])
        for i,title in enumerate(['생애 연표','인물 관계','평가와 근거']):
            dialog.get_by_role('button',name=title).click()
            expect(dialog.locator('section')).to_have_attribute('aria-label',title)
            assert dialog.evaluate("""e=>{
              const box=e.getBoundingClientRect(),body=e.querySelector('section');
              return e.scrollWidth<=e.clientWidth+1 && body.scrollWidth<=body.clientWidth+1 &&
                box.left>=0 && box.right<=innerWidth+1 && box.top>=0 && box.bottom<=innerHeight+1 &&
                body.clientHeight>80;
            }""")
            if i==2:
                links=dialog.locator('a')
                assert links.count()>=2 and all(a.get_attribute('href').startswith('https://') for a in links.all())
            if page.viewport_size['width']<=900:
                capture(hero+str(i))
        dialog.locator('a').last.scroll_into_view_if_needed()
        expect(dialog.locator('a').last).to_be_in_viewport()
        page.go_back()
        expect(dialog).to_have_count(0)

    try:
        # 구판 언기와 청해 전투의 진행 중 저장을 새 버전에서 열어 대조한다.
        base=os.environ.get('CHECK_BASE_COMMIT','8aacf60c65ae723585a2cd20719f7e30a43ae5dc')
        if base:
            def asset(name):
                return subprocess.check_output(['git','show',base+':'+name])
            html,game=asset('index.html'),asset('game.js')
            for hero,step in [('trinring','yanqi'),('trinring','qinghai')]:
                page.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
                page.route('**/game.js*',lambda r:r.fulfill(body=game,content_type='text/javascript; charset=utf-8'))
                seed(hero,step)
                click('이어서 하기')
                page.locator('#muster-suggest').click()
                page.locator('#muster-go').click()
                opening_lines()
                if step=='yanqi':
                    capture('previous')
                save="id=>JSON.parse(localStorage.getItem(id)).battle"
                previous=page.evaluate(save,save_keys[hero])
                assert previous
                page.unroute_all()
                page.reload()
                if version:
                    assert version in page.content()
                click('이어서 하기')
                if step=='yanqi':
                    expect(page.get_by_text('본편 이야기로 이동',exact=True)).to_be_visible()
                    capture('resume')
                    click('저장한 전투 이어하기')
                page.locator('#overview').wait_for()
                assert previous==page.evaluate(save,save_keys[hero]),hero
                if step=='yanqi':
                    page.reload()
                    click('이어서 하기')
                    click('본편 이야기로 이동')
                    assert previous==page.evaluate(save,save_keys[hero]),hero
                    click('이 전투의 진행만 지우고 이야기로 이동')
                    expect(page.locator('#line')).to_contain_text(scenes['yanqi']['lines'][0])
                    assert not page.evaluate(save,save_keys[hero])
                print('PASS previous',hero,step,flush=True)

        for sid,pos in [('wuhai',0),('yanqi',2),('yinshi',0),('gardez',0),('lahore',0),('bara',0),('djondjo',0),('kunta',0),('pot',2),('goldLeaf',2),('pomegranate',3),('calabash',2),('spearEars',2)]:
            scene=scenes[sid]
            hero=scene['hero']
            seed(hero,sid)
            page.locator('.pick').filter(has_text=names[hero]).first.click()
            expect(page.get_by_role('button',name='완독 해설')).to_have_count(0)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            for n,line in enumerate(scene['lines']):
                if n:
                    option=page.locator('#choices button:visible').first
                    if option.is_visible():
                        option.click()
                    else:
                        next_line.click()
                expect(page.locator('#line')).to_contain_text(line)
                if n==min(pos,len(scene["lines"])-1):
                    capture(sid)
            page.locator('#inquiry-open').click()
            expect(page.locator('#inquiry')).to_contain_text(scene['question'])
            page.locator('#inquiry-options button').nth(scene['correct']).click()
            expect(page.locator('#inquiry-feedback')).to_be_visible()
            capture(sid+'Question')
            if sid=='yanqi':
                page.locator('#inquiry-evidence summary').click()
                links=page.locator('#inquiry-evidence a')
                assert links.count()>=1
                expect(links.first).to_contain_text(scene['source'])
                assert links.first.get_attribute('href')==scene['href']
            page.go_back()
            expect(page.locator('#inquiry')).not_to_be_visible()
            if sid=='yanqi':
                next_line.click()
                page.wait_for_function("id=>JSON.parse(localStorage.getItem('yeoljeon-trinring')).step===id",arg=scene['next'])
                assert scene['next']=='yinshi'
        print('PASS story and evidence',flush=True)
        for hero,(w,h) in zip(names,[(390,844),(320,660),(844,390),(390,844),(390,844)]):
            resize(w,h)
            seed(hero,'end',True)
            click('장수 도감')
            click(names[hero])
            page.locator('.life-open').click()
            before=snapshot()
            read_card(hero)
            assert before==snapshot()
            expect(page.locator('.life-open')).to_be_visible()
        # 청해 전투 복습을 마치고 저장을 대조한다.
        resize(390,844)
        seed('trinring','yellow',True)
        page.locator('.pick').filter(has_text=names['trinring']).first.click()
        click('지난 장 복습')
        review=page.locator('#review')
        expect(review).to_be_visible()
        before=snapshot()
        review.locator('.review-list [data-step="qinghai"]').click()
        expect(review.locator('h3')).to_have_text(scenes['reviewTitle'])
        expect(review.locator('.review-history')).to_contain_text(scenes['reviewResult'])
        expect(review.locator('.review-lines').filter(has_text='전투 뒤').last).to_contain_text(scenes['reviewLine'])
        capture('trinringReview')
        review.get_by_text('시기와 장소의 근거',exact=True).first.click()
        link=review.locator('.history-time a').first
        expect(link).to_be_visible()
        assert link.get_attribute('href').startswith('https://')
        review.get_by_text('시기와 장소의 근거',exact=True).first.click()
        review.get_by_text('역사 탐구 해설',exact=True).first.click()
        expect(review.locator('.review-interpretation')).to_have_count(2)
        page.go_back()
        expect(review.locator('.review-list')).to_be_visible()
        page.go_back()
        expect(review).to_have_count(0)
        assert before==snapshot()
        resize(1280,840)
        seed('trinring','yellow',True)
        page.locator('.pick').filter(has_text=names['trinring']).first.click()
        click('이어서 하기')
        for _ in range(45):
            if page.get_by_role('button',name='완독 해설').is_visible():
                break
            if page.locator('#choices button:visible').count():
                page.locator('#choices button:visible').first.click()
                continue
            if not next_line.is_visible():
                page.wait_for_timeout(100)
                continue
            next_line.click()
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-trinring')).step==='end'")
        page.get_by_role('button',name='완독 해설').click()
        read_card('trinring')
        page.get_by_role('button',name='전투 골라 하기').first.click()
        for title in scenes['replay']:
            expect(page.get_by_role("button",name=title).first).to_be_visible()
        page.get_by_role('button',name=scenes['replay'][0]).first.click()
        page.locator('#muster-suggest').wait_for()
        assert page.evaluate("id=>JSON.parse(localStorage.getItem(id)).step",save_keys['trinring'])=='end'
        print('PASS ending, album, replay and back',flush=True)
        resize(390,844)
        # 다른 네 편과 신규 세 전장의 첫 턴 저장을 실제 조작으로 대조한다.
        selected=[('trinring','dafei'),('murongke','jicheng'),('ghorid','tarain'),('svyatoslav','kagan')]
        selected.extend(('sonniali',step) for step in added)
        for hero,step in selected:
            assert step in fixtures[hero],hero
            seed(hero,step)
            click('이어서 하기')
            page.locator('#muster-suggest').click()
            page.locator('#muster-go').click()
            opening_lines()
            before=page.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
            assert before and before['turn']==1,(hero,step)
            if step in added:
                capture(step+'Field')
            page.reload()
            click('이어서 하기')
            page.locator('#overview').wait_for()
            assert before==page.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
            print('PASS selected field',hero,step,flush=True)
        for hero,(step,title,event,effect,targets) in fields.items():
            seed(hero,step,party=parties[hero])
            click('이어서 하기')
            guide=page.locator('.equipment-guide')
            if guide.count():
                guide.locator('summary').click()
                guide.locator('canvas').first.wait_for()
                assert guide.locator('figure strong').count()>=2
                guide.locator('summary').click()
            page.locator('#muster-suggest').click()

            page.locator('#muster-go').click()
            opening_lines()
            # 도트 병사와 이름이 함께 보이는 기본 배율로 촬영한다.
            capture(hero+'Field')

            page.locator('#overview').click()
            expect(page.locator('#field-map')).to_be_visible()

            page.go_back()
            expect(page.locator('#field-map')).not_to_be_visible()
            before=page.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
            page.reload()
            click('이어서 하기')
            page.locator('#overview').wait_for()
            assert before==page.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
            # 기본 수동 속도에서 두 번 바꿔 실제 전투 조작으로 네 배속에 들어간다.
            click('1배속')
            click('2배속')
            expect(page.get_by_text('4배속',exact=True)).to_be_visible()
            # 실제 첫 턴을 끝내고 각 장면의 설명과 저장된 대상, 전황 보고를 대조한다.
            click('턴 종료')
            click('턴 종료')
            next_line.wait_for(timeout=60000)
            expect(page.locator('#line')).to_contain_text(event)
            for _ in range(12):
                if effect in page.locator('#line').inner_text() or not next_line.is_visible():
                    break
                next_line.click()
            expect(page.locator('#line')).to_contain_text(effect)
            next_line.click()
            page.locator('#report').click()
            report=page.locator('#field-report .phase-report')
            expect(report.locator('h3')).to_have_text(title)
            expect(report).to_contain_text(event)
            expect(report).to_contain_text(effect)
            assert report.locator('a').get_attribute('href').startswith('https://')
            capture(hero+'Turn')
            page.locator('#field-report form button').click()
            page.locator('#overview').click()
            expect(page.locator('#field-map')).to_be_visible()
            page.go_back()
            expect(page.locator('#field-map')).not_to_be_visible()
            current=page.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
            phase=current['phase']
            assert phase['turn']==2 and sorted(phase['active'])==sorted(targets) and phase['total']==len(targets),(hero,phase)
            for target in targets:
                initial=next(u for u in before['units'] if u['id']==target)
                affected=next(u for u in current['units'] if u['id']==target)
                if effect=='한 차례':
                    assert affected['confused'],hero
                elif effect in ('앞으로 나서요','전진해요'):
                    assert affected['ai']=='advance',(hero,target,affected['ai'])
                else:
                    for stat in ['attack','defense']:
                        assert affected[stat]==int(initial[stat]*(.9 if effect=='10%' else .85)+.5),(target,stat,initial[stat],affected[stat])
            page.reload()
            click('이어서 하기')
            page.locator('#overview').wait_for()
            assert current==page.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
            if hero=='trinring':
                # 청해에서 2턴까지 진행한 저장을 포인터와 키보드를 쓰는 PC 크롬에서도 연다.
                pc=browser.new_context(viewport=dict(width=1280,height=840),storage_state=context.storage_state(),
                                       service_workers='block',reduced_motion='reduce')
                screen=pc.new_page()
                screen.on('pageerror', lambda e: errors.append(str(e)))
                screen.goto(url,timeout=90000)
                screen.get_by_text('이어서 하기',exact=True).first.click()
                # 넓은 화면은 같은 전황을 오른쪽에 상시 표시한다.
                sheet=screen.locator('#intel .phase-report')
                expect(sheet).to_be_visible()
                expect(sheet.locator('h3')).to_have_text(title)
                expect(sheet).to_contain_text(effect)
                assert sheet.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
                expect(screen.locator('#report')).not_to_be_visible()
                screen.locator('#overview').click()
                expect(screen.locator('#field-map')).to_be_visible()
                screen.keyboard.press('Escape')
                expect(screen.locator('#field-map')).not_to_be_visible()
                assert current==screen.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
                pc.close()
                print('PASS desktop turn 2, report and map',flush=True)
            print('PASS turn 2',hero,step,flush=True)
        print('PASS equipment, field and reload',flush=True)
        for hero,step in [(h,v[0]) for h,v in fields.items()]:
            seed(hero,step,after=True)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            page.locator('#inquiry-open').click()
            page.locator('#inquiry-options button').first.click()
            expect(page.locator('#inquiry-feedback')).to_be_visible()
            page.locator('#inquiry-evidence summary').click()
            expect(page.locator('#inquiry-evidence p')).to_have_count(2)
            assert page.locator('#inquiry-evidence a').first.get_attribute('href').startswith('https://')
        if version or os.environ.get('STORY_SCREENSHOTS')=='docs/ui-history-45-4':
            page.goto(url.split('?')[0]+'docs/ui-history-45-4/')
            for width in [390,320,844,1280]:
                resize(width,844 if width<800 else 650)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
                for tab in ['then','now']:
                    page.locator('label[for='+tab+']').click()
                    expect(page.locator('figure.'+tab)).to_be_visible()
                    expect(page.locator('.compare figure:visible')).to_have_count(1)
            photos=page.locator('img')
            assert set(photos.evaluate_all("imgs=>imgs.map(i=>i.getAttribute('src'))"))=={n+'.png' for n in gallery}
            expect(photos).to_have_count(44)
            photos.evaluate_all("imgs=>imgs.forEach(i=>i.loading='eager')")
            page.wait_for_function("Array.from(document.images).every(i=>i.complete && i.naturalWidth===390 && i.naturalHeight===844)")
            print('PASS gallery, 44 screenshots and mobile comparison',flush=True)
        assert not errors,errors
        print('PASS 198-202',version or 'local',flush=True)
    except Exception:
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
