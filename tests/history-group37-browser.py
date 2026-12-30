"""격리된 Chrome에서 63~67편의 완독 해설·탐구·출전·이어서 하기를 확인한다.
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
with ThreadingHTTPServer(('127.0.0.1', int(os.environ.get('CHECK_PORT','8437'))), Handler) as server, sync_playwright() as pw:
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

    names={'surena':'수레나','abumuslim':'아부 무슬림','krishnadevaraya':'크리슈나데바라야','itzcoatl':'이츠코아틀','charles5':'카를 5세'}
    fixtures,save_keys=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      const fixtures={};
      for(const b of chronicles.slice(62,67)){
        const replay=(b.exercises??[]).map(s=>s.id).sort();
        const expected={
          surena:'returnRoad,scoutsLost,twentySwords,winterTowns',
          abumuslim:'emptyCamp,firstRiders,lastCamp,nasrCamp,nightChase,oxusCrossing,sogdRoad,tusanVillage',
          krishnadevaraya:'ghatArchers,tentRopes',
          itzcoatl:'boysCanoes,ocolcoField,piercedWall,swordDance,warmValley',
        };
        if(replay.join()!==(expected[b.id]??'')) throw Error(b.id+' 재현 목록 '+replay);
        fixtures[b.id]=Object.fromEntries(b.steps.filter(s=>s.battle).map(s=>[s.id,{
          turns:s.battle.win.find(w=>w.type==='after')?.turn??5,bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
        }]));
      }
      console.log(JSON.stringify([fixtures,Object.fromEntries(chronicles.slice(62,67).map(b=>[b.id,b.saveKey]))]));
    """]))
    assert set(fixtures)==set(names)
    assert [len(fixtures[h]) for h in names]==[17,5,18,17,19]
    fields={
        'surena':('arrowCamels','꿰뚫린 방패','손과 방패를 한꺼번에','한 차례',['infantry-1','infantry-2']),
        'abumuslim':('strippedWing','맞은편의 빈자리','하산이 군사를 왼쪽으로','10%',['infantry-1','infantry-2']),
        'krishnadevaraya':('boulderRoad','산을 울리는 망치 소리','한 사람이 겨우 지나던 산길','10%',['archer-1','archer-2']),
        'itzcoatl':('smallDrum','북소리에 뒤따른 함성','왕이 등에 멘 작은 북을','한 차례',['archer-1','archer-2']),
        'charles5':('ingolstadt','흙을 나르는 손','맞은편 포구에 불꽃이','10%',['cannon-1','cannon-2']),
    }
    scenes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {storyInquiries} from './data/history/inquiry-story.js';
      import {outcomes,aftermath} from './data/history/group37-surena.js';
      const acts={reviewResult:outcomes['surena/arrowCamels'][0],reviewLine:aftermath['surena/arrowCamels'][0][1]};
      for(const [hero,id] of [['surena','returnRoad'],['abumuslim','firstRiders'],['krishnadevaraya','tentRopes'],['itzcoatl','boysCanoes'],['charles5','paviaNews']]) {
        const b=chronicles.find(b=>b.id===hero);
        const i=b.steps.findIndex(s=>s.id===id);
        const topic=storyInquiries[hero+'/'+id];
        acts[id]={hero,lines:b.steps[i].lines.flatMap(l=>[l.text,...(l.choices?.[0].reply??[]).map(r=>r.text)]),next:b.steps[i+1].id,
          question:topic[0],correct:topic[3],source:topic[4][0]};
      }
      acts.reviewTitle=chronicles.find(b=>b.id==='surena').steps.find(s=>s.id==='arrowCamels').name;
      const b=chronicles.find(b=>b.id==='surena');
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

    gallery={'previous','resume','returnRoadSources','charles52','surenaReview'}
    gallery.update(sid+suffix for sid in ['returnRoad','firstRiders','tentRopes','boysCanoes','paviaNews'] for suffix in ['','Question'])
    gallery.update(hero+kind for hero in fields for kind in ('Field','Map','Turn'))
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
        # 구판 쫓겨난 왕의 길과 화살 실은 낙타 전투의 진행 중 저장을 새 버전에서 열어 대조한다.
        base=os.environ.get('CHECK_BASE_COMMIT','dc6680ea4ad520578b632e6c3ec9461a5813aca3')
        if base:
            def asset(name):
                return subprocess.check_output(['git','show',base+':'+name])
            html,game=asset('index.html'),asset('game.js')
            for hero,step in [('surena','returnRoad'),('surena','arrowCamels')]:
                page.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
                page.route('**/game.js*',lambda r:r.fulfill(body=game,content_type='text/javascript; charset=utf-8'))
                seed(hero,step)
                click('이어서 하기')
                page.locator('#muster-suggest').click()
                page.locator('#muster-go').click()
                opening_lines()
                if step=='returnRoad':
                    capture('previous')
                save="id=>JSON.parse(localStorage.getItem(id)).battle"
                previous=page.evaluate(save,save_keys[hero])
                assert previous
                page.unroute_all()
                page.reload()
                if version:
                    assert version in page.content()
                click('이어서 하기')
                if step=='returnRoad':
                    expect(page.get_by_text('본편 이야기로 이동',exact=True)).to_be_visible()
                    capture('resume')
                    click('저장한 전투 이어하기')
                page.locator('#overview').wait_for()
                assert previous==page.evaluate(save,save_keys[hero]),hero
                if step=='returnRoad':
                    page.reload()
                    click('이어서 하기')
                    click('본편 이야기로 이동')
                    assert previous==page.evaluate(save,save_keys[hero]),hero
                    click('이 전투의 진행만 지우고 이야기로 이동')
                    expect(page.locator('#line')).to_contain_text(scenes['returnRoad']['lines'][0])
                    assert not page.evaluate(save,save_keys[hero])
                print('PASS previous',hero,step,flush=True)

        for sid,pos in [('returnRoad',2),('firstRiders',2),('tentRopes',1),('boysCanoes',1),('paviaNews',1)]:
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
            if sid=='returnRoad':
                page.locator('#inquiry-evidence summary').click()
                links=page.locator('#inquiry-evidence a')
                assert links.count()>=1
                expect(links.first).to_contain_text(scene['source'])
                assert links.first.get_attribute('href').startswith('https://www.gutenberg.org/')
                capture('returnRoadSources')
            page.go_back()
            expect(page.locator('#inquiry')).not_to_be_visible()
            if sid=='returnRoad':
                next_line.click()
                page.wait_for_function("id=>JSON.parse(localStorage.getItem('yeoljeon-surena')).step===id",arg=scene['next'])
                assert scene['next']=='crownAgain'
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
        # 카르하이 전투 복습을 마치고 저장을 대조한다.
        resize(390,844)
        seed('surena','farMargiana',True)
        page.locator('.pick').filter(has_text=names['surena']).first.click()
        click('지난 장 복습')
        review=page.locator('#review')
        expect(review).to_be_visible()
        before=snapshot()
        review.locator('.review-list [data-step="arrowCamels"]').click()
        expect(review.locator('h3')).to_have_text(scenes['reviewTitle'])
        expect(review.locator('.review-history')).to_contain_text(scenes['reviewResult'])
        expect(review.locator('.review-lines').filter(has_text='전투 뒤').last).to_contain_text(scenes['reviewLine'])
        capture('surenaReview')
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
        seed('surena','farMargiana',True)
        page.locator('.pick').filter(has_text=names['surena']).first.click()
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
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-surena')).step==='end'")
        page.get_by_role('button',name='완독 해설').click()
        read_card('surena')
        page.get_by_role('button',name='전투 골라 하기').first.click()
        for title in scenes['replay']:
            expect(page.get_by_role("button",name=title).first).to_be_visible()
        page.get_by_role('button',name=scenes['replay'][0]).first.click()
        page.locator('#muster-suggest').wait_for()
        assert page.evaluate("id=>JSON.parse(localStorage.getItem(id)).step",save_keys['surena'])=='end'
        print('PASS ending, album, replay and back',flush=True)
        resize(390,844)
        # 추가 전장과 아부 무슬림의 기존 전장에 추천 편성으로 출전한 뒤 첫 턴 저장이 다시 열리는지 확인한다.
        for hero,step in zip(names,['suSquare','strippedWing','kdDiwani','izTepano','c5Supply'],strict=True):
            assert step in fixtures[hero],hero
            seed(hero,step)
            click('이어서 하기')
            page.locator('#muster-suggest').click()
            page.locator('#muster-go').click()
            opening_lines()
            before=page.evaluate("id=>JSON.parse(localStorage.getItem(id)).battle",save_keys[hero])
            assert before and before['turn']==1,(hero,step)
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
            if hero=='surena':
                # 카르하이에서 2턴까지 진행한 저장을 포인터와 키보드를 쓰는 PC 크롬에서도 연다.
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
        if version or os.environ.get('STORY_SCREENSHOTS')=='docs/ui-group37':
            page.goto(url.split('?')[0]+'docs/ui-group37/')
            for width in [390,320,844,1280]:
                resize(width,844 if width<800 else 650)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
                for tab in ['then','now']:
                    page.locator('label[for='+tab+']').click()
                    expect(page.locator('figure.'+tab)).to_be_visible()
                    expect(page.locator('.compare figure:visible')).to_have_count(1)
            photos=page.locator('img')
            assert set(photos.evaluate_all("imgs=>imgs.map(i=>i.getAttribute('src'))"))=={n+'.png' for n in gallery}
            expect(photos).to_have_count(30)
            photos.evaluate_all("imgs=>imgs.forEach(i=>i.loading='eager')")
            page.wait_for_function("Array.from(document.images).every(i=>i.complete && i.naturalWidth===390 && i.naturalHeight===844)")
            print('PASS gallery, 30 screenshots and mobile comparison',flush=True)
        assert not errors,errors
        print('PASS 63-67',version or 'local',flush=True)
    except Exception:
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
