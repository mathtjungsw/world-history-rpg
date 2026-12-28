"""격리된 Chrome에서 173~177편의 완독 해설·탐구·출전·이어서 하기를 확인한다.
저장소 루트에서 실행하며 직전 배포본은 CHECK_BASE_COMMIT으로 바꾸고 빈 값으로 생략할 수 있다.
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
        except (ConnectionResetError, BrokenPipeError):
            pass


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(9000)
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

    names={'piye':'피예','ahmoseI':'아흐모세 1세','samori':'사모리 투레','menelikII':'메넬리크 2세','nzinga':'은징가 여왕'}
    fixtures=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      const fixtures={};
      for(const b of chronicles.slice(172,177)){
        fixtures[b.id]=Object.fromEntries(b.steps.filter(s=>s.battle).map(s=>[s.id,{
          turns:5,bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
        }]));
      }
      console.log(JSON.stringify(fixtures));
    """]))
    assert set(fixtures)==set(names)
    fields={
        'piye':('ep173x1','성벽 너머로 날아간 돌','투석병','20%','쿠시의 궁수'),
        'ahmoseI':('ep174x0','두 번째로 들어간 물길','제드쿠','한 차례','왕과 같은 이름의 장교'),
        'samori':('ep175Worokoro','동틀 무렵의 돌파','돌파','20%','기병의 창'),
        'menelikII':('ep176x1','성 밖의 물길','타이투 황후','20%','메넬리크의 군대'),
        'nzinga':('ep177x3','진영에 남겨진 짐','짐짝','한 차례','활을 든 현지 군사'),
    }
    # 각 임무를 이긴 도전 직전의 누적 성장값으로 첫 턴을 넘긴다.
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
          for (let i=0;i<10;i++) {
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
    assert 'ep175x0' not in fixtures['samori']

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

    try:
        # 직전 배포의 아바리스는 본편에서, 칸칸은 별도 재현에서 그대로 이어진다.
        base=os.environ.get('CHECK_BASE_COMMIT','9c2b2d9a0d39d8bc6b4942cf834b5285157ac513')
        if base and not version:
            def asset(name):
                return subprocess.check_output(['git','show',base+':'+name])
            html,game=asset('index.html'),asset('game.js')
            for hero,step in [('ahmoseI','ep174x0'),('samori','ep175x0')]:
                page.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
                page.route('**/game.js*',lambda r:r.fulfill(body=game,content_type='text/javascript; charset=utf-8'))
                seed(hero,step)
                click('이어서 하기')
                page.locator('#muster-suggest').click()
                if hero=='ahmoseI':
                    capture('before')
                page.locator('#muster-go').click()
                next_line.click()
                page.locator('#overview').wait_for()
                if hero=='ahmoseI':
                    capture('beforeField')
                    page.locator('#overview').click()
                    expect(page.locator('#field-map')).to_be_visible()
                    capture('beforeMap')
                    page.go_back()
                    expect(page.locator('#field-map')).not_to_be_visible()
                save="id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle"
                previous=page.evaluate(save,hero)
                assert previous
                page.unroute_all()
                page.reload()
                click('이어서 하기')
                if hero=='samori':
                    expect(page.get_by_text('저장한 전투 이어하기',exact=True)).to_be_visible()
                    capture('replay')
                    click('저장한 전투 이어하기')
                page.locator('#overview').wait_for()
                assert previous==page.evaluate(save,hero),hero
                print('PASS previous',hero,step,flush=True)
        seed('samori','ep175x0')
        click('이어서 하기')
        page.locator('#story:visible').wait_for()
        expect(page.locator('#line')).to_contain_text('비산두구에 남아')
        capture('samoriStory')
        seed('ahmoseI','ep174Four')
        page.locator('.pick').filter(has_text='아흐모세').first.click()
        expect(page.get_by_role('button',name='완독 해설')).to_have_count(0)
        click('이어서 하기')
        page.locator('#story:visible').wait_for()
        expect(page.locator('#line')).to_contain_text('남자 한 명과 여자 세 명')
        capture('history')
        next_line.click()
        next_line.click()
        page.locator('#inquiry-open').click()
        expect(page.locator('#inquiry')).to_contain_text('손을 흔든 여자')
        page.locator('#inquiry-options button').first.click()
        expect(page.locator('#inquiry-feedback')).to_be_visible()
        capture('question')
        page.go_back()
        expect(page.locator('#inquiry')).not_to_be_visible()
        next_line.click()
        expect(page.locator('#line')).to_contain_text('샤루헨')
        seed('ahmoseI','farewell',True)
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        expect(page.get_by_role('button',name='완독 해설')).to_be_visible()
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-ahmoseI')).step==='end'")
        print('PASS story to completion',flush=True)
        for hero,(w,h) in zip(names,[(390,844),(320,660),(360,740),(390,844),(844,390)]):
            resize(w,h)
            seed(hero,'end',True)
            click('장수 도감')
            click(names[hero])
            page.locator('.life-open').click()
            before=snapshot()
            read_card(hero)
            assert before==snapshot()
            expect(page.locator('.life-open')).to_be_visible()
        resize(1280,840)
        seed('ahmoseI','farewell',True)
        page.locator('.pick').filter(has_text='아흐모세').first.click()
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        page.get_by_role('button',name='완독 해설').click()
        read_card('ahmoseI')
        print('PASS ending, album and back',flush=True)
        resize(390,844)
        for hero,(step,title,event,effect,gear) in fields.items():
            seed(hero,step,party=parties[hero])
            click('이어서 하기')
            guide=page.locator('.equipment-guide')
            guide.locator('summary').click()
            guide.locator('canvas').first.wait_for()
            expect(guide).to_contain_text(gear)
            if hero=='ahmoseI':
                guide.locator('p').first.scroll_into_view_if_needed()
                capture('kit')
            guide.locator('summary').click()
            page.locator('#muster-suggest').click()
            page.locator('#muster-go').click()
            next_line.click()
            page.locator('#overview').wait_for()
            capture(hero+'Field')
            page.locator('#overview').click()
            expect(page.locator('#field-map')).to_be_visible()
            capture(hero+'Map')
            page.go_back()
            expect(page.locator('#field-map')).not_to_be_visible()
            before=page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",hero)
            page.reload()
            click('이어서 하기')
            page.locator('#overview').wait_for()
            assert before==page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",hero)
            # 실제 첫 턴을 끝내고 각 장면의 설명과 저장된 대상, 전황 보고를 대조한다.
            click('턴 종료')
            click('턴 종료')
            next_line.wait_for(timeout=60000)
            expect(page.locator('#line')).to_contain_text(event)
            next_line.click()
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
            phase=page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle.phase",hero)
            assert phase['turn']==2 and 'spear-1' in phase['active'],(hero,phase)
            print('PASS turn 2',hero,step,flush=True)
        print('PASS equipment, field and reload',flush=True)
        for hero,(step,*_) in fields.items():
            seed(hero,step,after=True)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            page.locator('#inquiry-open').click()
            page.locator('#inquiry-options button').first.click()
            expect(page.locator('#inquiry-feedback')).to_be_visible()
            capture(hero+'After')
        assert not errors,errors
        print('PASS 173-177',version or 'local',flush=True)
    except Exception:
        capture('error')
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
