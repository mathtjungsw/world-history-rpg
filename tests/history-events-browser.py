"""격리된 Chrome에서 사건 연표와 지도, 복습의 진행 범위를 확인한다."""
import re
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
    page.set_default_timeout(20000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    page.goto(url)
    if version:
        assert version in page.content()
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ:
            path = Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(parents=True,exist_ok=True)
            page.wait_for_timeout(380)
            page.screenshot(path=path/(name+'.png'))

    def snapshot():
        return page.evaluate("()=>Object.fromEntries(Object.entries(localStorage).sort())")

    def resize(w,h):
        page.set_viewport_size(dict(width=w,height=h))
        page.wait_for_function("""()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'""")
        assert page.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth &&
         [...document.querySelectorAll('#title,#title-views,.library,.event-card,.event-actions button,.event-tools select,.event-map canvas')]
           .every(el=>el.scrollWidth<=el.clientWidth+1)"""), (w,h)

    def click(s):
        page.get_by_text(s,exact=True).first.click()

    def search(term):
        page.locator('.event-tools input').fill(term)

    def seed(step,after=False):
        page.evaluate("""([step,after])=>{
          localStorage.clear();
          localStorage.setItem('yeoljeon-yisunsin',JSON.stringify({
            version:1,step,battle:null,records:{myeongnyang:{turns:5,bonus:[]}},roster:{},
            aftermath:after?step:null,savedAt:Date.now()
          }));
        }""",[step,after])
        page.reload()
        page.get_by_text('이어서 하기',exact=True).first.wait_for()

    seed('luck')
    click('열전 선택')
    page.locator('.catalog-tools input').fill('명 량')
    expect(page.locator('.open-volume[data-id="yisunsin"]')).to_be_visible()
    page.locator('.search-events').click()
    cards = page.locator('.event-card')
    card = cards.first
    canvas = card.locator('canvas[role="img"]')
    expect(cards).to_have_count(1)
    expect(canvas).to_be_visible()
    expect(card).to_contain_text('울돌목')
    expect(card).to_contain_text('한산도')
    saved = snapshot()
    page.locator('.suggestions').get_by_text('명량',exact=True).click()
    capture('strait')
    for w,h in [(320,568),(360,740),(390,844),(844,390),(1280,800)]:
        resize(w,h)
    resize(390,844)
    card.locator('.event-actions button').last.click()
    review = page.locator('#review')
    expect(review.locator('h3')).to_have_text('명량 대첩')
    review.get_by_text('전장 지도',exact=True).click()
    expect(review.locator('.event-map canvas')).to_be_visible()
    capture('review')
    page.go_back()
    expect(review.locator('.review-list button')).to_have_count(1)
    page.go_back()
    expect(review).to_have_count(0)
    assert saved==snapshot()

    search('노량')
    expect(cards).to_have_count(2)
    expect(page.locator('.event-grid')).to_contain_text('시마즈 요시히로')
    expect(card.locator('.event-actions button').last).to_be_disabled()
    expect(page.locator('.event-grid')).not_to_contain_text('내 죽음을')
    search('워 털 루')
    expect(cards).to_have_count(3)
    expect(card).to_contain_text('나폴레옹')
    expect(card).to_contain_text('4개 장')
    expect(canvas).to_be_visible()
    page.locator('.suggestions').get_by_text('워털루',exact=True).click()
    page.locator('#title').evaluate('el=>el.scrollTop=0')
    capture('waterloo')
    resize(1280,800)
    for i in [1,2]:
        cards.nth(i).locator('summary').click()
    page.locator('#title').evaluate('el=>el.scrollTop=0')
    capture('allies')
    resize(390,844)
    switch = cards.nth(1).locator('.event-map button')
    expect(switch).to_be_visible()
    switch.click()
    expect(cards.nth(1).locator('.event-map canvas')).to_have_attribute('aria-label',re.compile('연고지'))
    capture('compare')
    cards.nth(1).get_by_text('열전 보기').click()
    expect(page.locator('#title-name')).to_contain_text('웰링턴')
    click('뒤로')
    expect(cards).to_have_count(3)
    expect(cards.nth(1).locator('.event-map canvas')).to_be_visible()
    assert saved==snapshot()
    search('앙카라 전투')
    expect(cards).to_have_count(2)
    for name in ['티무르','바예지드 1세']:
        expect(page.locator('.event-grid')).to_contain_text(name)
    capture('ankara')
    search('파르살루스')
    expect(cards).to_have_count(3)
    card.locator('summary').click()
    expect(card.locator('.event-map')).to_have_count(0)
    expect(card).to_contain_text('기원전')
    page.locator('.mapped').click()
    expect(cards).to_have_count(0)
    page.locator('.suggestions').get_by_text('적벽').click()
    expect(cards).to_have_count(6)
    expect(page.locator('.event-grid')).to_contain_text('감녕')
    expect(page.locator('.event-grid')).to_contain_text('제갈량')
    page.locator('.event-tools select').select_option('3')
    expect(cards).to_have_count(0)
    page.locator('.event-results .reset').click()
    expect(cards).to_have_count(12)
    page.locator('.event-more').click()
    expect(cards).to_have_count(24)
    assert saved==snapshot()

    seed('myeongnyang',True)
    click('열전 선택')
    click('사건 연표')
    search('명량')
    expect(card.locator('.event-actions button').last).to_be_disabled()
    click('뒤로')
    click('이어서 하기')
    page.locator('#life-map').click()
    expect(page.locator('#log-lines .event-map canvas')).to_be_visible()
    expect(page.locator('#log-lines')).to_contain_text('연고지 · 한산도')
    expect(page.locator('#log-lines')).not_to_contain_text('노량 해전')
    capture('journey')
    assert not errors,errors
    browser.close()
    server.shutdown()
    print('H10 사건명·전장·연고지 구분, 검색 복귀, 현재·미래 잠금, 복습, 시기 필터, 저장 불변, 5개 폭',version or 'local')
