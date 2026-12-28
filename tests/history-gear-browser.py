"""격리된 Chrome에서 출전 전 양군의 장비와 전투 진입 및 복원을 확인한다."""
import os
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
    guide = page.locator('.equipment-guide')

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

    def inspect(hero,step,terms,shot=None):
        load(hero,step)
        def saved():
            return page.evaluate("k=>localStorage.getItem('yeoljeon-'+k)",hero)
        before=saved()
        assert not guide.locator('canvas').count()
        guide.locator('summary').click()
        guide.locator('canvas').first.wait_for()
        for term in terms:
            expect(guide).to_contain_text(term)
        assert guide.locator('canvas').evaluate_all("""list=>list.every(c=>
          c.width===128&&c.getContext('2d').getImageData(0,0,128,128).data.some(v=>v))""")
        count=guide.locator('canvas').count()
        assert page.evaluate("""()=>[...document.querySelectorAll('#muster, .equipment-guide, .equipment-guide *')]
          .every(el=>el.scrollWidth<=el.clientWidth+1)""")
        if shot:
            guide.evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
            capture(shot)
        guide.locator('summary').click()
        guide.locator('summary').click()
        assert count==guide.locator('canvas').count() and before==saved()
        assert not errors,errors
        print(hero,step,count,flush=True)

    try:
        inspect('wellington','greatSquares',['흉갑과 기병도','방진','기마포병의 야전포'],'guide')
        for w,h in [(320,660),(360,740),(844,390),(1280,840),(390,844)]:
            page.set_viewport_size(dict(width=w,height=h))
            page.wait_for_function("()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'")
            assert guide.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        inspect('ramesses','rrCamp',['전차','활'],'nile')
        inspect('pachacuti','caytoTown',['돌팔매와 투석구'])
        inspect('cortesC5','ep178x2',['양쪽 모두','석궁'])
        assert '흑요석' not in guide.inner_text()
        inspect('cuauhtemoc','ep179x0',['도보 정찰병','석궁','흑요석'],'mexica')
        inspect('cuauhtemoc','ep179x3',['카누','베르간틴'],'lake')
        inspect('ney','ep165x11',['방진을 지키는 총검','장총','포대 엄호 총병'])
        page.locator('#muster-suggest').click()
        page.locator('#muster-go').click()
        page.locator('#battle').wait_for()
        page.locator('#next').click()
        page.wait_for_function("()=>JSON.parse(localStorage.getItem('yeoljeon-ney')).battle?.turn===1")
        page.wait_for_timeout(480)
        capture('ney')
        page.reload()
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.locator('#battle').wait_for()
        page.wait_for_timeout(700)
        assert not errors,errors
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-ney')).battle.turn===1")
        print('PASS H12 양군 그림, 다섯 화면 폭, 안내 재열기, 전투·저장 복원',version or 'local')
    except Exception:
        capture('error')
        print('page errors',errors,page.locator('body').inner_text()[:360])
        raise
    finally:
        browser.close()
        server.shutdown()
