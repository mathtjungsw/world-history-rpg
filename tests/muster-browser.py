"""Python Playwright와 Chrome으로 풍읍 전투 명단의 인물 소개를 검사한다."""
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel="chrome")

    page = browser.new_page(has_touch=True, viewport={"width": 390, "height": 844}, service_workers="block")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script('''
        localStorage.setItem('yeoljeon-mine', JSON.stringify({
          version:1, officers:{caocao:{level:1,exp:0}, jeanne:{level:2,exp:0}}
        }));
        localStorage.setItem('yeoljeon-liubang', JSON.stringify({
          version:1, step:'feng', battle:null, roster:{}, records:{}, savedAt:Date.now()
        }));
    ''')
    page.goto(f"http://127.0.0.1:{server.server_port}", wait_until="domcontentloaded")
    page.get_by_text("이어서 하기", exact=True).first.click()
    el = page.locator

    def state():
        return page.evaluate('''()=>[
          document.querySelector('#muster .scroll').scrollTop,
          document.querySelector('#muster-status').innerText,
          document.querySelector('.muster-tools input').value,
          document.querySelector('.muster-tools select').value,
          [...document.querySelectorAll('.selected .bio-name')].map(b=>b.innerText)
        ]''')

    def check(selector, back=False):
        button = el(selector).first
        button.scroll_into_view_if_needed()
        before = state()
        button.click()
        expect(el("#profile[open]")).to_be_visible()
        expect(el("#profile-facts dd")).not_to_be_empty()
        if back:
            page.evaluate("history.back()")
        else:
            el("#profile-close").click()
        expect(el("#profile")).to_be_hidden()
        assert before == state(), (before, state())

    check("#muster-must .bio-portrait")
    expect(el("#profile-facts dd")).to_contain_text("패현")
    check("#muster-choose .bio-name", True)
    el("#muster-choose .pick-officer").first.click()
    expect(el("#muster-choose .selected")).to_have_count(1)
    el("#muster-suggest").click()
    for _ in range(4):
        free = el('#muster .pick-officer[aria-pressed=false]:enabled')
        if not free.count():
            break
        free.first.click()
    el(".muster-tools select").select_option("level")
    el(".muster-tools input").fill("조조")
    expect(el("#muster-guests .pick-officer")).to_be_disabled()
    check("#muster-guests .bio-name", True)
    expect(el("#profile-name")).to_have_text("조조")
    el(".muster-tools input").fill("")
    for w,h in [(320,640),(1280,800)]:
        page.set_viewport_size(dict(width=w,height=h))
        check("#muster-choose .bio-portrait")
        assert el("#muster .scroll").evaluate("e=>e.scrollWidth<=e.clientWidth")
    el("#muster-suggest").click()
    el("#muster-go").click()
    expect(el("#battle")).to_be_visible()
    for _ in range(15):
        if el("#actions button").first.is_visible():
            break
        page.keyboard.press("Enter")
        page.wait_for_timeout(350)
    expect(el("#actions button").first).to_be_visible()
    assert not errors, errors
    print("출전 명단 인물 소개와 전투 진입 확인")
    browser.close()
    server.shutdown()
