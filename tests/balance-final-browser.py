"""B13 공개 비교표. 저장소 루트에서 python3 tests/balance-final-browser.py 실행."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
from threading import Thread
from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


folder = Path('docs/balance/b13')
shots = Path('dist/b13-screens')
shots.mkdir(parents=True, exist_ok=True)
focus = json.loads((folder/'focus.json').read_text())
replays = json.loads((folder/'replays.json').read_text())['rows']
expect.set_options(timeout=30000)
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
    for width,height in [(320,568),(390,844),(1280,800)]:
        page = browser.new_page(viewport={'width':width,'height':height}, is_mobile=width<500, has_touch=width<500)
        errors = []
        page.on('pageerror', lambda err: errors.append(str(err)))
        page.goto(f'http://127.0.0.1:{server.server_port}/docs/balance/b13/')
        el = page.locator

        def check():
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            assert not errors, errors
            visible = el('main').inner_text()
            assert not any(s in visible for s in ['undefined','NaN','불러오지 못했습니다'])

        def tab(name):
            el(f'button[aria-controls="{name}"]').click()
            expect(el('nav [aria-pressed=true]')).to_have_count(1)
            expect(el('#'+name)).to_be_visible()

        expect(el('#target')).to_contain_text('4,965전')
        check()
        page.screenshot(path=shots/f'main-{width}.png')
        el('#more').click()
        expect(el('#results li')).to_have_count(40)
        for kind,n in [('changes',37),('losses',24),('turns',19),('idle',71),('replays',364),
                       ('long',sum(r['losses']>=10 for r in replays)),('compare',sum('tactics' in r for r in replays))]:
            el('#kind').select_option(kind)
            expect(el('#count')).to_contain_text(str(n)+'전 중')
            if kind=='changes':
                el('#results summary').first.click()
                expect(el('#results table').first).to_be_visible()
            check()
        el('#compare').click()
        expect(el('#results li').first).to_contain_text('두 아우의 침입')
        el('#query').fill('두아우의침입')
        expect(el('#results li')).to_have_count(1)
        expect(el('#results')).to_contain_text('352패')
        expect(el('#results')).to_contain_text('3패 뒤')
        el('#query').fill('결과없음')
        expect(el('#more')).to_be_hidden()
        tab('units')
        expect(el('#unit option')).to_have_count(45)
        for i in range(45):
            el('#unit').select_option(index=i)
            check()
        tab('retry')
        expect(el('#field option')).to_have_count(6)
        for i in range(6):
            el('#field').select_option(index=i)
            expect(el('#retry-table .panel')).to_have_count(4 if i==1 else 2)
            if i==0:
                el('#retry-table summary').first.click()
                expect(el('#retry-table details').first.locator('tbody tr')).to_have_count(21)
            if i==1:
                expect(el('#retry-table')).to_contain_text('103패')
            if i==5:
                expect(el('#retry-table')).to_contain_text('129패')
            check()
        tab('focus')
        expect(el('#hero option')).to_have_count(len(focus['books']))
        total=0
        for hero in focus['books']:
            el('#hero').select_option(hero)
            total+=el('#battle option').count()
            el('#battle').select_option(index=el('#battle option').count()-1)
            check()
        assert total==len(focus['rows'])==1035
        el('#hero').select_option('tecumseh')
        el('#battle').select_option('tecumseh/tcMei')
        expect(el('#shots tr')).to_have_count(4)
        expect(el('#shots tr').nth(1).locator('td').first).to_have_text('22')
        check()
        tab('main')
        expect(el('#query')).to_have_value('결과없음')
        page.goto(page.url.split('#')[0]+'#compare')
        page.reload()
        expect(el('#kind')).to_have_value('compare')
        expect(el('#results li').first).to_contain_text('352패')
        check()
        print('PASS',width,'기본과 재현, 45종, 재도전 6전, 총병 30편',flush=True)
        page.close()
    browser.close()
    server.shutdown()
