"""격리된 Chrome에서 39~43편의 완독 해설·탐구·출전·이어서 하기를 확인한다.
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
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(20000)
    page.set_default_navigation_timeout(45000)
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

    names={'thutmose':'투트모세 3세','lakshmibai':'락슈미바이','guanyiwu':'관중',
           'cyrus':'키루스 2세','chandragupta':'찬드라굽타'}
    phases={'thutmose':('중앙에 선 파라오','카르나크','10%'),
            'cyrus':('프테리아에서 쫓겨난 사람들','헤로도토스','한 차례')}

    # 전용 시나리오라 편마다 시작과 끝의 ID, 이야기 줄 수, 전투 이름이 다르다.
    # 전투 저장에는 기록과 실제 편성만 넣고, 새 전투의 부대와 목표는 앱에서 생성한다.
    books=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {officers} from './data/officers.js';
      import {joinedRoster} from './src/battle/muster.js';
      import {inquiryText} from './src/inquiry.js';
      const output={};
      for(const book of chronicles.slice(38,43)){
        const {id,steps}=book;
        const missions=steps.filter(s=>s.battle);
        const target={thutmose:'megiddoField',cyrus:'pteriaDusk'}[id];
        const selected=target?missions.find(s=>s.id===target):missions[0];
        const records=Object.fromEntries(missions.map(s=>[s.id,{
          turns:s.battle.win.find(w=>w.type==='after')?.turn??5,
          bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
        }]));
        const phase=target?selected.battle.turns.find(t=>t.turn===2):null;
        const last=steps.at(-1);
        if(!last.lines||!steps[0].lines||!selected.battle.muster)throw Error(id+' 장 구성');
        output[id]={
          records, start:steps[0].id, end:last.id, finale:last.lines.map(l=>l.text),
          replay:(book.exercises??[]).map(s=>s.id).sort(), mission:selected.id, title:selected.name,
          question:inquiryText(book,selected), phase, party:joinedRoster(selected.battle,officers,{})
        };
        if(id==='thutmose'){
          const at=steps.findIndex(s=>s.id==='aruna'), aruna=steps[at];
          output[id].pass={lines:aruna.lines.map(l=>l.text), next:steps[at+1].lines[0].text,
            question:inquiryText(book,aruna)};
        }
      }
      console.log(JSON.stringify(output));
    """]))
    assert list(books)==list(names)
    fixtures={hero:b['records'] for hero,b in books.items()}
    assert [len(fixtures[h]) for h in names]==[22,10,5,9,7]
    assert books['thutmose']['replay']==['aruna','niy','simyra']
    assert len({b['end'] for b in books.values()})==5

    def click(name):
        page.get_by_text(name,exact=True).first.click()

    def seed(hero,step,finished=False,after=False,party=None):
        page.evaluate("""([id,step,records,after,roster])=>{
            localStorage.clear();
            localStorage.setItem('yeoljeon-'+id,JSON.stringify({
               version:1,step,introduced:step,battle:null,records,roster,savedAt:Date.now(),
               ...(after?{aftermath:step}:{})
            }));
        }""",[hero,step,fixtures[hero] if finished else ({step:fixtures[hero][step]} if after else {}),after,party or {}])
        page.reload()
        page.get_by_text('장수 도감',exact=True).first.wait_for()

    def snapshot():
        return page.evaluate("()=>Object.fromEntries(Object.entries(localStorage).sort())")

    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ:
            path=Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(parents=True,exist_ok=True)
            page.wait_for_timeout(240)
            page.screenshot(path=path/(name+'.png'))

    dialog=page.locator('.life-record[open]')
    next_line=page.locator('#next')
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

    def battle_save(hero):
        data=page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id))",hero)
        assert data['battle'] and data['battle']['turn']>=1,hero
        return data

    def read_line(text):
        line=page.locator('#line')
        expect(line).to_contain_text(text)
        # 좁은 화면의 긴 대사는 마지막 문장까지 읽어야 ‘다음’으로 바뀐다.
        for _ in range(8):
            if not next_line.is_visible() or next_line.inner_text()!='더 보기':
                break
            next_line.click()
        next_line.click()

    def deploy():
        page.locator('#muster-go').click()
        # 전투 중 대화는 임무에 따라 1~3줄이다. 지도 뒤로 가려진 대화는 남기지 않는다.
        page.locator('#story.overlay:visible').wait_for()
        page.locator('#skip').click()
        expect(page.locator('#story')).not_to_be_visible()
        page.locator('#overview').wait_for()
        page.get_by_text('턴 종료',exact=True).first.wait_for()

    def ask(topic,name):
        before=snapshot()
        page.locator('#inquiry-open').click()
        expect(page.locator('#inquiry-question')).to_have_text(topic['question'])
        options=page.locator('#inquiry-options button')
        expect(options).to_have_count(2)
        for i in [1-topic['stronger'],topic['stronger']]:
            options.nth(i).click()
            feedback=page.locator('#inquiry-feedback')
            expect(feedback).to_contain_text(topic['choices'][i][1])
            expect(feedback).to_have_attribute('data-supported',str(i==topic['stronger']).lower())
        capture(name)
        page.locator('#inquiry-evidence summary').click()
        link=page.locator('#inquiry-evidence a').first
        expect(link).to_be_visible()
        assert link.get_attribute('href')==topic['sources'][0][1]
        page.go_back()
        expect(page.locator('#inquiry')).not_to_be_visible()
        assert before==snapshot()

    def resume(hero,previous,archived=False):
        page.reload()
        click('이어서 하기')
        if archived:
            expect(page.get_by_text('본편 이야기로 이동',exact=True)).to_be_visible()
            capture('arunaMove')
            click('저장한 전투 이어하기')
        page.locator('#overview').wait_for()
        current=battle_save(hero)
        for key in ['step','battle','records','roster']:
            assert previous.get(key)==current.get(key),(hero,key)

    def check_turn(hero,initial):
        book=books[hero]
        title,event,effect=phases[hero]
        plan=book['phase']
        assert plan['title']==title and event in plan['talk'][0]['text'] and effect in plan['detail']
        click('1배속')
        click('2배속')
        expect(page.get_by_text('4배속',exact=True)).to_be_visible()
        click('턴 종료')
        click('턴 종료')
        next_line.wait_for(timeout=60000)
        for line in plan['talk']:
            read_line(line['text'])
        read_line(effect)
        page.locator('#report').click()
        report=page.locator('#field-report .phase-report')
        expect(report.locator('h3')).to_have_text(title)
        expect(report).to_contain_text(event)
        expect(report).to_contain_text(effect)
        assert report.locator('a').get_attribute('href')==plan['source'][1]
        capture(hero+'Turn')
        page.locator('#field-report form button').click()
        current=battle_save(hero)
        phase=current['battle']['phase']
        targets={u for e in plan['effects'] for u in e.get('units',[])}
        assert targets and phase['turn']==2 and phase['total']==len(targets),(hero,phase)
        assert set(phase['active'])==targets,(hero,phase)
        for target in targets:
            old=next(u for u in initial['battle']['units'] if u['id']==target)
            now=next(u for u in current['battle']['units'] if u['id']==target)
            if hero=='thutmose':
                for stat in ['attack','defense']:
                    assert now[stat]==int(old[stat]*.9+.5),(hero,target,stat)
            else:
                assert target=='spear-1' and now['confused'],target
        resume(hero,current)
        print('PASS turn 2 and reload',hero,book['mission'],flush=True)

    try:
        # 구판 앱이 직접 저장한 전장을 신판에서 이어 간다. 구판 에셋은 로컬 검증에만 쓴다.
        base=os.environ.get('CHECK_BASE_COMMIT','a1c474e06af18d26ddf2f09917624ed7125023b6')
        hero='thutmose'
        if base and not version:
            def asset(name):
                return subprocess.check_output(['git','show',base+':'+name])
            html,game=asset('index.html'),asset('game.js')
            for sid in ['megiddoField','aruna']:
                page.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
                page.route('**/game.js*',lambda r:r.fulfill(body=game,content_type='text/javascript; charset=utf-8'))
                seed(hero,sid)
                click('이어서 하기')
                page.locator('#muster-suggest').click()
                if sid=='megiddoField':
                    capture('before')
                deploy()
                if sid=='megiddoField':
                    capture('beforeField')
                previous=battle_save(hero)
                assert previous['step']==sid
                page.unroute_all()
                resume(hero,previous,archived=sid=='aruna')
                print('PASS previous',sid,flush=True)
            del html,game

        # 아루나는 새 본편에서 매복전 대신 후위를 기다린 이야기다.
        scene=books[hero]['pass']
        seed(hero,'aruna')
        page.locator('.pick').filter(has_text=names[hero]).first.click()
        expect(page.get_by_role('button',name='완독 해설')).to_have_count(0)
        click('이어서 하기')
        page.locator('#story:visible').wait_for()
        capture('arunaScene')
        for line in scene['lines'][:-1]:
            read_line(line)
        expect(page.locator('#line')).to_contain_text(scene['lines'][-1])
        ask(scene['question'],'arunaQuestion')
        read_line(scene['lines'][-1])
        expect(page.locator('#line')).to_contain_text(scene['next'])
        print('PASS aruna scene and inquiry',flush=True)

        for h,(w,height) in zip(names,[(390,844),(320,660),(844,390),(390,844),(360,740)]):
            resize(w,height)
            seed(h,'end',True)
            click('장수 도감')
            click(names[h])
            page.locator('.life-open').click()
            before=snapshot()
            read_card(h)
            assert before==snapshot()
            expect(page.locator('.life-open')).to_be_visible()
            print('PASS album',h,flush=True)

        # 전적이 남은 야전의 결말·질문을 확인하고, 마지막 장을 읽어 완독한다.
        resize(390,844)
        book=books[hero]
        seed(hero,book['end'],True)
        page.locator('.pick').filter(has_text=names[hero]).first.click()
        click('지난 장 복습')
        review=page.locator('#review')
        expect(review).to_be_visible()
        before=snapshot()
        review.locator('.review-list [data-step="megiddoField"]').click()
        expect(review.locator('h3')).to_have_text(book['title'])
        for line in book['question']['result']:
            expect(review.locator('.review-history')).to_contain_text(line)
        capture('thutmoseReview')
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
        click('이어서 하기')
        for line in book['finale']:
            read_line(line)
        page.get_by_role('button',name='완독 해설').click()
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-thutmose')).step==='end'")
        read_card(hero)
        print('PASS review and completion',flush=True)

        resize(390,844)
        for h,info in books.items():
            seed(h,info['mission'],party=info['party'])
            click('이어서 하기')
            page.locator('#muster-suggest').click()
            capture(h+'Muster')
            deploy()
            capture(h+'Field')
            initial=battle_save(h)
            assert initial['step']==info['mission'] and initial['battle']['turn']==1
            print('PASS field',h,info['mission'],flush=True)
            if h not in phases:
                continue
            page.locator('#overview').click()
            expect(page.locator('#field-map')).to_be_visible()
            capture(h+'Map')
            page.go_back()
            expect(page.locator('#field-map')).not_to_be_visible()
            resume(h,initial)
            check_turn(h,initial)
            seed(h,info['mission'],after=True)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            expect(page.locator('#chapter')).to_contain_text('전투 뒤')
            ask(info['question'],h+'After')
        assert not errors,errors
        print('PASS 39-43',version or 'local',flush=True)
    except Exception:
        capture('error')
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
