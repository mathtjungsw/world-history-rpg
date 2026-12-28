"""격리된 Chrome에서 153~157편의 완독 해설·탐구·출전·이어서 하기를 확인한다."""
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

    names={'honda':'혼다 다다카쓰','moriM':'모리 모토나리','antonius':'안토니우스','yuanKhan':'쿠빌라이 칸','sulla':'술라'}
    fixtures=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      const fixtures={};
      for(const b of chronicles.slice(152,157)){
        fixtures[b.id]=Object.fromEntries(b.steps.filter(s=>s.battle).map(s=>[s.id,{
          turns:5,bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
        }]));
      }
      console.log(JSON.stringify(fixtures));
    """]))
    def click(name):
        page.get_by_text(name,exact=True).first.click()

    def seed(hero,step,finished=False,after=False):
        page.evaluate("""([id,step,records,after])=>{
            localStorage.clear();
            localStorage.setItem('yeoljeon-'+id,JSON.stringify({
               version:1,step,introduced:step,battle:null,records,roster:{},savedAt:Date.now(),
               ...(after?{aftermath:step}:{})
            }));
        }""",[hero,step,fixtures[hero] if finished else ({step:fixtures[hero][step]} if after else {}),after])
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
            if page.viewport_size['width']<=900 and (hero,i) in [('honda',0),('moriM',1),('antonius',2),('sulla',1),('yuanKhan',0)]:
                capture(hero+str(i))
        dialog.locator('a').last.scroll_into_view_if_needed()
        expect(dialog.locator('a').last).to_be_in_viewport()
        page.go_back()
        expect(dialog).to_have_count(0)

    try:
        # 직전 배포본으로 실제 출전한 뒤 같은 테스트 브라우저에서 최신판으로 이어 본다.
        if os.environ.get('CHECK_BASE_COMMIT') and not version:
            base=os.environ['CHECK_BASE_COMMIT']
            def asset(name):
                return subprocess.check_output(['git','show',base+':'+name])
            html,game=asset('index.html'),asset('game.js')
            page.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
            page.route('**/game.js*',lambda r:r.fulfill(body=game,content_type='text/javascript; charset=utf-8'))
            seed('honda','ep153x0')
            click('이어서 하기')
            page.locator('#muster-suggest').click()
            capture('before')
            page.locator('#muster-go').click()
            next_line.click()
            page.locator('#overview').wait_for()
            save="()=>JSON.parse(localStorage.getItem('yeoljeon-honda')).battle"
            previous=page.evaluate(save)
            assert previous
            page.unroute_all()
            page.reload()
            click('이어서 하기')
            click('저장한 전투 이어하기')
            page.locator('#overview').wait_for()
            assert previous==page.evaluate(save)
            print('PASS previous Odaka to replay',flush=True)
        seed('honda','ep153x0')
        page.locator('.pick').filter(has_text='혼다 다다카쓰').first.click()
        expect(page.get_by_role('button',name='완독 해설')).to_have_count(0)
        click('이어서 하기')
        page.locator('#story:visible').wait_for()
        expect(page.locator('#line')).to_contain_text('이마가와 편')
        capture('history')
        next_line.click()
        next_line.click()
        page.locator('#inquiry-open').click()
        page.locator('#inquiry-options button').first.click()
        expect(page.locator('#inquiry-feedback')).to_be_visible()
        capture('question')
        page.go_back()
        expect(page.locator('#inquiry')).not_to_be_visible()
        next_line.click()
        expect(page.locator('#line')).to_contain_text('오케하자마')
        seed('honda','farewell',True)
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        expect(page.get_by_role('button',name='완독 해설')).to_be_visible()
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-honda')).step==='end'")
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
        seed('yuanKhan','farewell',True)
        page.locator('.pick').filter(has_text='쿠빌라이 칸').first.click()
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        page.get_by_role('button',name='완독 해설').click()
        read_card('yuanKhan')
        print('PASS ending, album and back',flush=True)
        resize(390,844)
        for hero,step in [('honda','ep153x4'),('moriM','ep154x1'),('antonius','ep156Forum'),('yuanKhan','ep155River'),('sulla','ep157Bovanum')]:
            seed(hero,step)
            click('이어서 하기')
            guide=page.locator('.equipment-guide')
            guide.locator('summary').click()
            guide.locator('canvas').first.wait_for()
            if hero=='honda':
                expect(guide).to_contain_text('화승식 조총')
                guide.get_by_text('화승식 조총',exact=True).first.scroll_into_view_if_needed()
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
        print('PASS equipment, field and reload',flush=True)
        for hero,step in [('honda','ep153x3'),('moriM','ep154x3'),('antonius','ep156x8'),('yuanKhan','ep155Boats'),('sulla','ep157x7')]:
            seed(hero,step,after=True)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            page.locator('#inquiry-open').click()
            page.locator('#inquiry-options button').first.click()
            expect(page.locator('#inquiry-feedback')).to_be_visible()
            capture(hero+'After')
        assert not errors,errors
        print('PASS 153-157',version or 'local',flush=True)
    except Exception:
        capture('error')
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
