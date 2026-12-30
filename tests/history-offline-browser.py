"""업데이트 도중 통신이 끊겨도 마지막 설치본을 열고, 재연결 후 저장을 유지하는지 검사한다."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import re
from contextlib import ExitStack
from threading import Thread
from playwright.sync_api import expect, sync_playwright


# 로컬 Chrome에서만 미래 버전의 주소를 흉내 낸다. 게임 본문은 현재 빌드를 그대로 사용한다.
version = re.search(r'game\.js\?v=([0-9a-f]{12})', Path('index.html').read_text(encoding='utf8'))[1]
future = 'abcdef012345'


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        name = self.path.split('?')[0].strip('/') or 'index.html'
        if self.server.phase == 'partial' and name == 'game.js' and future in self.path:
            self.send_error(503)
            return
        if self.server.phase != 'initial' and name in ('sw.js', 'index.html', 'style.css'):
            body = Path(name).read_bytes().replace(version.encode(), future.encode())
            if name == 'style.css':
                body += b'\n/* next release */'
            self.send_response(200)
            self.send_header('Content-Type', self.guess_type(name)+'; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass


ThreadingHTTPServer.request_queue_size = 96
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw, ExitStack() as cleanup:
    server.phase = 'initial'
    Thread(target=server.serve_forever, daemon=True).start()
    cleanup.callback(server.shutdown)
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    cleanup.callback(browser.close)
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='allow', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(60000)
    url = 'http://127.0.0.1:'+str(server.server_port)+'/'
    page.goto(url)
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    key = 'yeoljeon-zhugeliang'
    save = json.dumps(dict(version=1, step='crossbowSilk', battle=None, records={}, roster={},
                           savedAt=1798617000000, levelPlan='separated'))
    page.evaluate('([k,v])=>localStorage.setItem(k,v)', [key,save])
    page.reload()
    page.get_by_text('이어서 하기', exact=True).first.click()
    expect(page.locator('#line')).to_contain_text('유비가 하구', timeout=30000)
    saved = page.evaluate('k=>localStorage.getItem(k)',key)
    print('PASS initial',version, flush=True)

    # 새 HTML과 CSS는 도착했지만 게임 본문은 내려받지 못한 상태다.
    server.phase = 'partial'
    page.goto(url, wait_until='domcontentloaded')
    assert future in page.content()
    page.get_by_text('다시 시도',exact=True).first.wait_for()
    context.set_offline(True)
    page.reload(wait_until='domcontentloaded')
    print('offline HTML',page.evaluate("()=>document.querySelector('script[type=module]').textContent.split('\\n')[1]"))
    assert version in page.content(), '완료되지 않은 새 버전이 이전 오프라인 시작 화면을 덮었다'
    page.get_by_text('이어서 하기',exact=True).first.wait_for()
    assert page.evaluate('k=>localStorage.getItem(k)',key)==saved
    assert page.evaluate("()=>fetch('style.css').then(r=>r.text()).then(s=>!s.includes('next release'))")
    print('PASS interrupted download, offline reload and previous save', flush=True)

    server.phase = 'complete'
    context.set_offline(False)
    page.evaluate("""async()=>{
      const workers=navigator.serviceWorker, r=await workers.ready;
      window.claimed=false;
      workers.addEventListener('controllerchange',()=>window.claimed=true,{once:true});
      await r.update();
    }""")
    page.wait_for_function("()=>window.claimed && navigator.serviceWorker.controller.state==='activated'")
    assert page.evaluate("()=>caches.keys()")==['world-history-rpg-'+future]
    context.set_offline(True)
    page.close()
    page = context.new_page()
    page.set_default_timeout(60000)
    page.goto(url)
    assert future in page.content()
    page.get_by_text('이어서 하기', exact=True).first.click()
    expect(page.locator('#line')).to_contain_text('유비가 하구', timeout=30000)
    assert page.evaluate("()=>fetch('style.css').then(r=>r.text()).then(s=>s.includes('next release'))")
    current = json.loads(page.evaluate('k=>localStorage.getItem(k)',key))
    assert {**current,'savedAt':0} == {**json.loads(saved),'savedAt':0}
    print('PASS update, offline new tab and continue',future)
