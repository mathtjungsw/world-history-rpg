"""풍읍 전투에서 필수·선택·초빙 장수의 상세 보기, 소개와 편성, 실제 출전을 검사한다."""
import shutil
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    chromium = shutil.which("chromium") or shutil.which("google-chrome")
    browser = pw.chromium.launch(executable_path=chromium) if chromium else pw.chromium.launch(channel="chrome")

    page = browser.new_page(has_touch=True, viewport={"width": 390, "height": 844}, service_workers="block")
    page.set_default_timeout(50000)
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
          [...document.querySelectorAll('.lineup button')].map(b=>b.innerText),
          [...document.querySelectorAll('.officer-toggle[aria-expanded=true]')].map(b=>b.getAttribute('aria-label'))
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

    def details(card):
        name = card.locator('.bio-name').inner_text()
        toggle = card.locator('.officer-toggle')
        body = card.locator('.officer-details')
        expect(toggle).to_be_enabled()
        assert toggle.get_attribute('aria-controls') == body.get_attribute('id')
        expect(card.locator('.officer-identity small')).to_contain_text('레벨')
        before = state()[1:5]
        for index,expanded in enumerate([False,True,False]):
            if index:
                toggle.click()
            expect(toggle).to_have_attribute('aria-expanded',str(expanded).lower())
            expect(toggle).to_contain_text('접기' if expanded else '펴기')
            assert name in toggle.get_attribute('aria-label')
            assert body.evaluate('e=>e.hidden') == (not expanded)
            assert state()[1:5] == before
            assert card.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            if expanded:
                expect(body).to_be_visible()
                expect(body).to_contain_text('방어')
                expect(body).to_contain_text('지력')
                expect(body).to_contain_text('공격 ×')
                expect(body.locator('.open-growth')).to_be_visible()
            else:
                expect(body).to_be_hidden()
                assert card.bounding_box()['height'] < 100

    cards = el('#muster .officer')
    expect(cards).to_have_count(8)
    expect(cards.locator('.officer-toggle[aria-expanded=false]')).to_have_count(8)
    expect(cards.locator('.officer-details[hidden]')).to_have_count(8)
    must = el('#muster-must .officer').first
    choice = el('#muster-choose .officer').first
    guest = el('#muster-guests .officer').first
    for card in (must, choice, guest):
        details(card)
    expect(must.locator('.pick-officer')).to_have_count(0)
    must.locator('.officer-toggle').press('Enter')
    choice.locator('.officer-toggle').tap()
    expect(el('#muster .officer-details:visible')).to_have_count(2)
    el('.muster-tools input').fill('조조')
    el('.muster-tools input').fill('')
    expect(el('#muster .officer-details:visible')).to_have_count(2)
    must.locator('.officer-toggle').press('Space')
    choice.locator('.officer-toggle').tap()
    expect(el('#muster .officer-details:visible')).to_have_count(0)
    check("#muster-must .bio-portrait")
    expect(el("#profile-facts dd")).to_contain_text("패현")
    check("#muster-choose .bio-name", True)
    expect(el('#muster-go')).to_be_disabled()
    choice.locator('.pick-officer').click()
    expect(el("#muster-choose .selected")).to_have_count(1)
    expect(el('#muster-go')).to_be_enabled()
    details(choice)
    guest.locator('.pick-officer').click()
    expect(el('#muster-guests .selected')).to_have_count(1)
    el("#muster-suggest").click()
    expect(el('#muster-guests .selected')).to_have_count(0)
    expect(el('#muster-choose .selected .bio-name')).to_have_text(['조참','주발'])
    el(".muster-tools select").select_option("level")
    expect(el('#muster-guests .bio-name')).to_have_text(['잔 다르크','조조'])
    el(".muster-tools input").fill("조조")
    expect(el("#muster-guests .pick-officer")).to_be_disabled()
    details(guest)
    check("#muster-guests .bio-name", True)
    expect(el("#profile-name")).to_have_text("조조")
    el('.lineup button').first.click()
    guest.locator('.pick-officer').click()
    expect(guest.locator('.pick-officer')).to_have_attribute('aria-pressed','true')
    el(".muster-tools input").fill("")
    for w,h in [(320,640),(1280,800)]:
        page.set_viewport_size(dict(width=w,height=h))
        details(choice)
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
