"""격리된 Chrome에서 열전 선택의 세기별 보기와 생애 비율 보기를 확인한다."""
import argparse
import os
import re
from functools import partial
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


def check_width(page):
    overflow = page.evaluate("""() => {
      const nodes = document.querySelectorAll(
        'html,#title,#title-views,#title-atlas,.century-list,.century-head,.century-grid,' +
        '.century-grid button[data-id],[aria-label="연대 이동"]');
      return [...nodes].filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.width && (rect.left < -1 || rect.right > innerWidth+1 ||
            el.scrollWidth > el.clientWidth+1);
      }).map(el => [el.id || el.className,el.clientWidth,el.scrollWidth,el.textContent.slice(0,40)]);
    }""")
    assert not overflow, overflow


def test_view(browser, url, version, screenshots, width, height):
    mobile = width < 600
    context = browser.new_context(viewport=dict(width=width, height=height),
                                  is_mobile=mobile, has_touch=mobile,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(15000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))

    def capture(name):
        if screenshots:
            screenshots.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=screenshots / f'century-{width}-{name}.png', animations='disabled')

    def century(number):
        return page.locator('.century-list .century-head').filter(
            has_text=re.compile(rf'(?<!\d){number}\s*세기'), has_not_text='기원전')

    def compact():
        expect(page.get_by_text('간단히', exact=True)).to_be_visible()
        expect(page.locator('.century-list')).to_be_visible()
        expect(page.locator('.timeline')).to_be_hidden()
        check_width(page)

    try:
        page.goto(url)
        page.get_by_text('열전 선택', exact=True).first.click()
        if version:
            assert version in page.content()
        page.get_by_text('연대보기', exact=True).click()
        compact()
        capture('overview')
        full_height = page.locator('.century-list').evaluate('el=>el.offsetHeight')
        page.get_by_text('모두 펼치기', exact=True).click()
        visible = page.locator('.century-grid button[data-id]:visible')
        people = visible.evaluate_all('nodes=>nodes.map(el=>el.dataset.id)')
        assert len(people) == len(set(people)) and len(people) > 0
        assert page.locator('[data-time=assumed]').first.is_visible()
        expect(page.locator('.century-person[data-time=assumed]').first).to_contain_text('게임상 가정')
        check_width(page)
        page.get_by_text('모두 접기', exact=True).click()
        expect(visible).to_have_count(0)

        earlier, group, later = century(16), century(17), century(18)
        cards = page.locator('.century-grid button[data-id]:visible')
        expect(group).to_have_attribute('aria-expanded', 'false')
        initial_count = cards.count()
        group.click()
        expect(group).to_have_attribute('aria-expanded', 'true')
        assert cards.count() >= initial_count+2
        # 레이아웃 설정값 대신 실제 같은 줄에 놓인 버튼들의 위치를 비교한다.
        columns = page.locator('.century-grid:visible').evaluate_all("""grids => grids.map(grid=>{
          const rects = [...grid.querySelectorAll('button[data-id]')].map(b=>b.getBoundingClientRect());
          return rects.filter(r=>r.width && Math.abs(r.top-rects[0].top)<1).length;
        })""")
        assert max(columns, default=0) >= 2, columns
        check_width(page)
        group.evaluate("el => el.scrollIntoView({block:'center'})")
        capture('17')
        group.click()
        expect(group).to_have_attribute('aria-expanded', 'false')
        expect(cards).to_have_count(initial_count)

        group.click()
        earlier.click()
        expect(group).to_have_attribute('aria-expanded', 'true')
        expect(earlier).to_have_attribute('aria-expanded', 'true')
        expect(page.locator('.century-grid:visible').nth(1)).to_be_visible()
        check_width(page)

        jump = page.locator('[aria-label="연대 이동"]')
        option = jump.locator('option').filter(has_text=re.compile(r'(?<!\d)18\s*세기'),
                                               has_not_text='기원전')
        expect(option).to_have_count(1)
        jump.select_option(value=option.get_attribute('value'))
        expect(later).to_be_in_viewport()
        expect(later).to_have_attribute('aria-expanded', 'true')
        check_width(page)
        capture('18')

        peter = page.locator('.century-grid button[data-id="peterI"]:visible').first
        expect(peter).to_contain_text('표트르 대제')
        peter.click()
        expect(page.locator('#title-name')).to_have_text('표트르 대제 편')
        page.locator('#title-choices').get_by_text('뒤로', exact=True).click()
        compact()
        expect(group).to_have_attribute('aria-expanded', 'true')
        expect(earlier).to_have_attribute('aria-expanded', 'true')
        expect(peter).to_be_in_viewport(ratio=0.95)
        capture('back')

        page.get_by_text('비율대로', exact=True).click()
        expect(page.locator('.century-list')).to_be_hidden()
        expect(page.locator('.timeline')).to_be_visible()
        scaled = page.locator('.timeline button[data-id="peterI"]')
        expect(scaled).to_be_visible()
        expect(scaled).to_be_in_viewport()
        assert page.locator('.timeline button[data-id]').evaluate_all('nodes=>nodes.map(el=>el.dataset.id)') == people
        print('centuries', len(people), full_height, 'vs', page.locator('.timeline').evaluate('el=>el.offsetHeight'),flush=True)
        capture('scaled')
        page.get_by_text('간단히', exact=True).click()
        compact()
        expect(peter).to_be_in_viewport()
        assert not errors, errors
        print('PASS century', width, height, version or 'local', flush=True)
    except Exception:
        capture('error')
        print('FAIL', width, height, errors, page.locator('body').inner_text()[:300], flush=True)
        raise
    finally:
        context.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--screenshots', type=Path, default=os.environ.get('STORY_SCREENSHOTS'),
                        help='화면별 PNG를 저장할 폴더')
    args = parser.parse_args()
    version = os.environ.get('CHECK_PAGES_VERSION')
    handler = partial(Handler, directory=str(Path(__file__).resolve().parents[1]))
    ThreadingHTTPServer.request_queue_size = 128
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
               else f'http://127.0.0.1:{server.server_port}/')
        browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
        try:
            for width, height in [(320, 700), (390, 844), (1280, 800)]:
                test_view(browser, url, version, args.screenshots, width, height)
        finally:
            browser.close()
            server.shutdown()
