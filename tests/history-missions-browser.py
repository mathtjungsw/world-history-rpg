"""격리된 Chrome에서 작전도와 임무 중 저장·복원을 확인한다."""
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
    page.set_default_timeout(10500)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    page.goto(url)
    if version:
        assert version in page.content()
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    guide = page.locator('.route-guide')

    def capture(name):
        path = os.environ.get('STORY_SCREENSHOTS')
        if path:
            Path(path).mkdir(parents=True, exist_ok=True)
            page.wait_for_timeout(240)
            page.screenshot(path=Path(path)/(name+'.png'))

    def load(hero,step):
        page.evaluate("""([id,step])=>{
            localStorage.clear();
            localStorage.setItem('yeoljeon-'+id,JSON.stringify({
                version:1,step,introduced:step,battle:null,records:{},roster:{},savedAt:Date.now()
            }));
        }""",[hero,step])
        page.reload()
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.locator('#muster-go').wait_for()

    def inspect(hero,step,terms,shot):
        load(hero,step)
        page.locator('#muster-suggest').click()
        expect(guide).to_have_count(1)
        for term in terms:
            expect(guide).to_contain_text(term)
        canvas=guide.locator('canvas')
        assert canvas.evaluate("""el=>el.getAttribute('aria-label').includes('출발') &&
            el.getContext('2d').getImageData(0,0,el.width,el.height).data.some(v=>v)""")
        for w,h in [(320,660),(360,740),(844,390),(1280,840),(390,844)]:
            page.set_viewport_size(dict(width=w,height=h))
            page.wait_for_function("()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'")
            assert guide.evaluate("""el=>[el,...el.querySelectorAll('*')].every(e=>!e.clientWidth ||
                e.scrollWidth<=e.clientWidth+1) && el.getBoundingClientRect().right<=innerWidth""")
            if w==1280 and hero=='subutai':
                capture('desktop')
        page.locator('#muster-rule').evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
        capture(shot)
        print('guide', hero, step, flush=True)

    def saved(fixture):
        page.evaluate("""({hero,...data})=>{
          localStorage.clear();
          localStorage.setItem('yeoljeon-battle-controls', JSON.stringify({manual:4,automatic:4}));
          localStorage.setItem('yeoljeon-'+hero, JSON.stringify(data));
        }""",fixture)
        page.reload()
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()

    def zoom():
        button=page.locator('#zoom-out')
        for _ in range(5):
            if button.is_enabled():
                button.click()
        page.wait_for_timeout(190)

    try:
        inspect('batu','ep167x5',['상류 다리','2번'],'bridge')
        inspect('subutai','mohi',['하류 뗏목 나루','적진 뒤편'],'ford')
        inspect('cuauhtemoc','ep179x3',['카누','호수 쪽 물목'],'canoe')
        inspect('zhangliao','ep120x8',['포위된 병사','합비 쪽 길목'],'rescue')
        page.locator('#muster-go').click()
        page.locator('#battle').wait_for()
        page.locator('#next').click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()
        page.mouse.move(330,440)
        page.mouse.down()
        page.mouse.move(50,440,steps=10)
        page.mouse.up()
        capture('rescue-field')
        zoom()
        capture('first')
        assert '포위된 병사' in page.locator('body').inner_text()
        fixtures = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
            import { chronicles } from './data/chronicles.js';
            import { officers } from './data/officers.js';
            import { joinedRoster } from './src/battle/muster.js';
            import { simulate } from './tools/simulate.mjs';
            import { createBattle } from './src/battle/state.js';
            function fixture(hero,step,old=false) {
              const now = chronicles.find(b=>b.id===hero).steps.find(s=>s.id===step).battle;
              const data = old ? now.priorRoute : now;
              const roster = joinedRoster(data,officers,{});
              for (const entry of Object.values(roster)) entry.level=65;
              let battle;
              if (old) battle=createBattle(data,officers,roster);
              else simulate(data,roster,undefined,s=>{
                if (s.route.index===1 || s.route.held===1) battle=structuredClone(s);
              });
              if (!battle) throw Error(hero);
              return {hero,step,introduced:step,roster,battle,records:{},version:1,savedAt:Date.now()};
            }
            console.log(JSON.stringify([fixture('zhangliao','ep120x8',true),fixture('batu','ep167x5'),fixture('zhangliao','ep120x8')]));
        """]))
        old,held,second=fixtures
        saved(old)
        zoom()
        assert '동쪽 끝' in page.locator('body').inner_text()
        capture('old')
        saved(held)
        assert '1/2' in page.locator('body').inner_text()
        capture('hold')
        zoom()
        capture('hold-map')
        saved(second)
        page.reload()
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()
        zoom()
        assert '합비 쪽 길목' in page.locator('body').inner_text()
        capture('return')
        page.get_by_text('자동 전투',exact=True).first.click()
        page.locator('#result[open]').wait_for(timeout=20000)
        assert '구출 후 귀환' in page.locator('#result').inner_text()
        capture('result')
        assert not errors,errors
        print('PASS H13', version or 'local')
    except Exception:
        capture('error')
        print('page errors',errors,page.locator('body').inner_text()[:420])
        raise
    finally:
        browser.close()
        server.shutdown()
