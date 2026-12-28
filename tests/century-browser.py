"""격리된 Chrome에서 생애가 걸친 세기와 태어난 세기를 각각 검증한다."""
import argparse
import json
import os
import re
import subprocess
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


def expected_people():
    # 세기 배치 함수와 별도로, 생애의 양 끝을 포함해 직접 세어 본다.
    spans = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
        import { chronicles } from './data/chronicles.js';
        import { lifespan } from './src/history-time.js';
        console.log(JSON.stringify(chronicles.map(b=>{
          const {start,end}=lifespan(b);
          return [b.id,start,end];
        })));
    """], cwd=Path(__file__).resolve().parents[1]))
    by_century, births = {}, {}

    def key(year):
        return (year-1 if year > 0 else year)//100

    for hero, start, end in spans:
        births.setdefault(key(start), set()).add(hero)
        for century in range(key(start), key(end)+1):
            by_century.setdefault(century, set()).add(hero)
    return by_century, births


def check_layout(page):
    issues = page.evaluate("""() => {
      const errors=[];
      const nodes=document.querySelectorAll(
        'html,#title,#title-views,#title-atlas,.years-tools,.years-body,.century-list,.century-head,'+
        '.century-grid,.century-grid button[data-id],.timeline,.span-century,.span-head,.span-lanes,'+
        '.span-grid,.span-grid button[data-id],[aria-label="연대 이동"]');
      for (const el of nodes) {
        const r=el.getBoundingClientRect();
        if (!r.width) continue;
        if (r.left < -1 || r.right > innerWidth+1 || el.scrollWidth>el.clientWidth+1)
          errors.push(['너비',el.id||el.className,el.clientWidth,el.scrollWidth,el.textContent.slice(0,35)]);
        if (el.matches('button[data-id]') && el.scrollHeight>el.clientHeight+1)
          errors.push(['이름 잘림',el.dataset.id,el.clientHeight,el.scrollHeight]);
      }
      // 맨 아래까지 스크롤할 필요 없이 펼쳐진 모든 단추와 생애선의 실제 사각형을 비교한다.
      function verify(list) {
        const boxes=[...list].map(el=>({
          r:el.getBoundingClientRect(),id:el.dataset.id||el.dataset.person||el.textContent.slice(0,15)
        })).filter(o=>o.r.width&&o.r.height).sort((a,b)=>a.r.top-b.r.top);
        for (let i=0;i<boxes.length;i++) {
          const a=boxes[i];
          for(let j=i+1; j<boxes.length && boxes[j].r.top<a.r.bottom-1; j++){
            const b=boxes[j];
            if (a.r.left<b.r.right-1 && b.r.left<a.r.right-1) errors.push(['겹침',a.id,b.id]);
          }
        }
      }
      verify(document.querySelectorAll('.span-head,.century-head'));
      for (const grid of document.querySelectorAll('.span-grid,.century-grid'))
        verify(grid.querySelectorAll('button[data-id]'));
      for (const lanes of document.querySelectorAll('.span-lanes'))
        verify(lanes.querySelectorAll('i[data-person]'));
      return errors.slice(0,8);
    }""")
    assert not issues, issues


def check_scaled(page, expected, opened):
    rows = page.locator('.timeline > .span-century').evaluate_all("""rows=>rows.map(row=>{
      const head=row.querySelector('button.span-head');
      const list=(sel,attr)=>[...row.querySelectorAll(sel)].filter(el=>{
        const r=el.getBoundingClientRect();
        return r.width && r.height && getComputedStyle(el).visibility!=='hidden';
      }).map(el=>el.dataset[attr]);
      return {
        key:Number(row.dataset.century),height:row.getBoundingClientRect().height,
        label:head?.querySelector('span')?.textContent,
        state:head?.getAttribute('aria-expanded'),
        cards:list('.span-grid button[data-id]','id'),lanes:list('.span-lanes i[data-person]','person')
      };
    })""")
    keys = [row['key'] for row in rows]
    assert keys == list(range(min(expected), max(expected)+1)), keys
    sizes = {True: [], False: []}
    for row in rows:
        key = row['key']
        showing = key in opened
        assert row['label'] == f"{len(expected.get(key, set()))}명", row
        assert row['state'] == str(showing).lower(), row
        sizes[showing].append(row['height'])
        cards, lanes = row['cards'], row['lanes']
        assert len(cards) == len(set(cards)) and len(lanes) == len(set(lanes)), row
        assert set(cards) == (expected[key] if showing else set()), (row, expected.get(key))
        assert set(lanes) == expected.get(key, set()), (row, expected.get(key))
    for heights in sizes.values():
        if heights:
            assert min(heights) > 0 and max(heights)-min(heights) <= 1, heights
    if all(sizes.values()):
        assert min(sizes[True]) > max(sizes[False]), sizes
    check_layout(page)


def test_view(browser, url, version, screenshots, width, height, spans, births):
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

    def click(label):
        page.get_by_text(label, exact=True).click()

    def group(key):
        return page.locator(f'.timeline > .span-century[data-century="{key}"]')

    def head(key):
        return group(key).locator('button.span-head')

    def jump(key):
        control = page.locator('[aria-label="연대 이동"]')
        expect(control.locator(f'option[value="{key}"]')).to_have_count(1)
        control.select_option(value=str(key))

    def compact_head(number):
        return page.locator('.century-list .century-head').filter(
            has_text=re.compile(rf'(?<!\d){number}\s*세기'), has_not_text='기원전')

    def mode(scaled):
        label = '비율대로' if scaled else '간단히'
        expect(page.get_by_text(label, exact=True)).to_have_attribute('aria-pressed', 'true')
        expect(page.locator('.timeline' if scaled else '.century-list')).to_be_visible()
        expect(page.locator('.century-list' if scaled else '.timeline')).to_be_hidden()

    def in_front(card):
        # 고정된 도구 모음과 겹치면 화면 안에 들어왔더라도 누르기 어렵다.
        expect(card).to_be_in_viewport(ratio=0.95)
        result = card.evaluate("""el=>{
          const r=el.getBoundingClientRect(),bar=document.querySelector('.years-tools').getBoundingClientRect();
          return [r.top,bar.bottom,el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))];
        }""")
        assert result[0] >= result[1]-1 and result[2], result
        return result[0]

    def go_to(key):
        jump(key)
        expect(head(key)).to_have_attribute('aria-expanded', 'true')
        expect(head(key)).to_be_in_viewport()

    try:
        page.goto(url)
        page.get_by_text('열전 선택', exact=True).first.click()
        if version:
            assert version in page.content()
        click('연대보기')
        mode(True)
        check_scaled(page, spans, set())
        capture('overview')
        click('모두 펼치기')
        check_scaled(page, spans, set(spans))
        click('모두 접기')
        check_scaled(page, spans, set())
        head(16).click()
        check_scaled(page, spans, {16})
        head(16).click()
        check_scaled(page, spans, set())
        go_to(16)
        go_to(17)
        check_scaled(page, spans, {16, 17})
        for key in (16, 17):
            expect(group(key).locator('.span-grid button[data-id="peterI"]')).to_have_count(1)
            first_row = group(key).locator('.span-grid button[data-id]').evaluate_all("""nodes=>{
              const boxes=nodes.map(el=>el.getBoundingClientRect());
              return boxes.filter(r=>Math.abs(r.top-boxes[0].top)<1).length;
            }""")
            assert first_row >= 2, (key, first_row)
            expect(group(key).locator('.span-lanes i[data-person="peterI"]')).to_be_visible()
        positions = page.locator('.span-lanes i[data-person="peterI"]').evaluate_all(
            "nodes=>nodes.map(el=>el.getBoundingClientRect().left)")
        assert len(positions) == 2 and abs(positions[0]-positions[1]) <= 1, positions
        capture('18')
        peter = group(17).locator('.span-grid button[data-id="peterI"]')
        expect(peter).to_contain_text('표트르 대제')
        peter.evaluate("el=>el.scrollIntoView({block:'center',inline:'nearest'})")
        previous = in_front(peter)
        peter.click()
        expect(page.locator('#title-name')).to_have_text('표트르 대제 편')
        if mobile:
            page.go_back()
        else:
            page.locator('#title-choices').get_by_text('뒤로', exact=True).click()
        mode(True)
        check_scaled(page, spans, {16, 17})
        expect(peter).to_be_focused()
        current = in_front(peter)
        assert abs(current-previous) <= 3, (current, previous)
        capture('back')
        click('간단히')
        mode(False)
        compact_peter = page.locator('.century-grid button[data-id="peterI"]:visible')
        expect(compact_head(17)).to_have_attribute('aria-expanded', 'true')
        expect(compact_peter).to_have_count(1)
        in_front(compact_peter)
        click('비율대로')
        mode(True)
        check_scaled(page, spans, {16, 17})
        in_front(peter)
        click('모두 접기')
        go_to(-16)
        ahmose = group(-16).locator('.span-grid button[data-id="ahmoseI"]')
        expect(ahmose).to_contain_text('아흐모세')
        expect(ahmose).to_contain_text('게임상 가정')
        in_front(ahmose)
        capture('ahmose')
        check_scaled(page, spans, {-16})

        # 간단히에서는 각 인물을 태어난 세기에 한 번씩만 세고, 펼쳐 둔 여러 세기를 복원한다.
        click('간단히')
        mode(False)
        if page.get_by_text('모두 접기', exact=True).is_visible():
            click('모두 접기')
        cards = page.locator('.century-grid button[data-id]:visible')
        expect(cards).to_have_count(0)
        click('모두 펼치기')
        people = cards.evaluate_all('nodes=>nodes.map(el=>el.dataset.id)')
        assert len(people) == len(set(people)) and set(people) == set.union(*births.values())
        grids = page.locator('.century-grid:visible').evaluate_all("""nodes=>nodes.map(grid=>[
          Number(grid.id.slice('century-'.length)),
          [...grid.querySelectorAll('button[data-id]')].map(b=>b.dataset.id)
        ])""")
        assert {key:set(ids) for key,ids in grids} == births
        expect(page.locator('.century-person[data-time=assumed]').first).to_contain_text('게임상 가정')
        check_layout(page)
        click('모두 접기')
        expect(cards).to_have_count(0)
        earlier, group17, later = (compact_head(n) for n in (16, 17, 18))
        group17.click()
        expect(group17).to_have_attribute('aria-expanded', 'true')
        expect(cards).to_have_count(len(births[16]))
        group17.click()
        expect(cards).to_have_count(0)
        group17.click()
        earlier.click()
        jump(17)
        for header in (earlier, group17, later):
            expect(header).to_have_attribute('aria-expanded', 'true')
        expect(later).to_be_in_viewport()
        columns = page.locator('.century-grid:visible').evaluate_all("""grids=>grids.map(grid=>{
          const rects = [...grid.querySelectorAll('button[data-id]')].map(b=>b.getBoundingClientRect());
          return rects.filter(r=>r.width && Math.abs(r.top-rects[0].top)<1).length;
        })""")
        assert min(columns) >= 2, columns
        check_layout(page)
        compact_peter.evaluate("el=>el.scrollIntoView({block:'center'})")
        compact_peter.click()
        expect(page.locator('#title-name')).to_have_text('표트르 대제 편')
        page.locator('#title-choices').get_by_text('뒤로', exact=True).click()
        mode(False)
        for header in (earlier, group17, later):
            expect(header).to_have_attribute('aria-expanded', 'true')
        expect(compact_peter).to_be_focused()
        in_front(compact_peter)
        assert not errors, errors
        print('PASS century', width, height, len(people), version or 'local', flush=True)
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
    spans, births = expected_people()
    handler = partial(Handler, directory=str(Path(__file__).resolve().parents[1]))
    ThreadingHTTPServer.request_queue_size = 128
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
               else f'http://127.0.0.1:{server.server_port}/')
        browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
        try:
            for width, height in [(320, 700), (390, 844), (1280, 800)]:
                test_view(browser, url, version, args.screenshots, width, height, spans, births)
        finally:
            browser.close()
            server.shutdown()
