"""동시대 세계의 지역·활동 구간, 시기별 비교와 저장 불변을 격리된 Chrome에서 검사한다."""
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
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
            pass


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', int(os.environ.get('CHECK_PORT','8516'))), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(24000)
    page.set_default_navigation_timeout(90000)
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


    def click(text):
        page.get_by_text(text,exact=True).first.click()

    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ:
            path=Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(exist_ok=True,parents=True)
            page.wait_for_timeout(220)
            page.screenshot(path=path/(name+'.png'))

    def snapshot():
        return page.evaluate('()=>Object.fromEntries(Object.entries(localStorage).sort())')

    def fits(w,h,sel='#contemporaries'):
        resize(w,h)
        page.wait_for_function("()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'")
        modal=page.locator(sel)
        assert modal.evaluate("""n=>[n,...n.querySelectorAll('section,article,button,.co-track,.co-row,.co-place,a,header,footer')].every(el=>
            el.scrollWidth<=el.clientWidth+2 && el.getBoundingClientRect().left>=0 &&
            el.getBoundingClientRect().right<=innerWidth+1)"""),(w,h,sel)
        expect(modal.locator('footer button,.review-nav button').last).to_be_in_viewport()

    def back():
        page.go_back()
        page.wait_for_function("()=>history.state?.yeoljeonBack==='game'")


    panel=page.locator('#contemporaries')
    body=panel.locator('.co-body')
    search=panel.locator('input')
    def select_person(name,hero):
        search.fill(name)
        panel.locator('.co-row[data-book="'+hero+'"]').click()
        expect(panel.locator('.co-person').first).to_have_attribute('data-book',hero)

    def peer(hero):
        return panel.locator('.co-row[data-book="'+hero+'"]')

    def compare_button():
        page.locator('#title-choices').get_by_text('동시대 세계',exact=True).click()

    click('열전 선택')
    click('연대보기')
    before=snapshot()
    capture('years')
    page.locator('.co-launch').click()
    expect(panel.locator('.co-pair')).to_have_count(12)
    capture('pairs')
    for y in [-205,404,756,876,916,1071,1181,1420,1521,1597,1626,1813]:
        pair=panel.locator(f'[data-year="{y}"]')
        pair.scroll_into_view_if_needed()
        old=body.evaluate('el=>el.scrollTop')
        pair.click()
        expect(panel.locator('.co-side')).to_have_count(2)
        expect(panel.locator('a[href^="https://"]')).to_have_count(2)
        expect(panel.locator('.co-question')).to_be_visible()
        expect(panel.locator('.co-mark')).to_have_count(2)
        assert panel.locator('.co-mark').evaluate_all('items=>items[0].style.left===items[1].style.left')
        fits(390,844)
        capture('case'+str(y))
        for w,h in [(320,568),(844,390),(1280,800)]:
            fits(w,h)
            if y==1597 and w==1280:
                capture('desktop')
            if y==1521 and w==844:
                capture('landscape')
        resize(390,844)
        back()
        expect(pair).to_be_visible()
        page.wait_for_timeout(80)
        assert abs(body.evaluate('el=>el.scrollTop')-old)<3,(y,old)
    print('PASS 12 pairs, 4 viewport sizes, evidence and scrolling',flush=True)
    panel.locator('.co-action').click()
    expect(panel.locator('.co-row')).to_have_count(226)
    select_person('감녕','ganning')
    panel.get_by_text('같은 지역 포함',exact=True).click()
    panel.locator('select').select_option('215')
    expect(peer('zhangliao')).to_be_visible()
    peer('zhangliao').click()
    expect(panel.locator('h2')).to_contain_text('215년')
    capture('ganning')
    back()
    back()
    select_person('척준경','cheok')
    panel.get_by_text('같은 지역 포함',exact=True).click()
    panel.locator('select').select_option('1108')
    expect(peer('yungwan')).to_be_visible()
    peer('yungwan').click()
    expect(panel.locator('h2')).to_contain_text('1108년')
    capture('cheok')
    back()
    panel.get_by_text('같은 지역 포함',exact=True).click()
    back()
    select_person('바야르','bayard')
    panel.locator('select').select_option('1503')
    expect(peer('cordobaAD')).to_be_visible()
    peer('cordobaAD').click()
    expect(panel.locator('h2')).to_contain_text('1503년')
    capture('bayard')
    back()
    back()
    select_person('곤살로','cordobaAD')
    panel.locator('select').select_option('1496')
    expect(peer('doriaC5')).to_be_visible()
    peer('doriaC5').click()
    expect(panel.locator('h2')).to_contain_text('1496년')
    capture('cordobaAD')
    back()
    back()
    select_person('도리아','doriaC5')
    panel.locator('select').select_option('1538')
    expect(peer('hayreddinC5')).to_be_visible()
    peer('hayreddinC5').click()
    expect(panel.locator('h2')).to_contain_text('1538년')
    capture('doriaC5')
    back()
    back()
    select_person('하이렛딘','hayreddinC5')
    panel.locator('select').select_option('1535')
    expect(peer('charles5')).to_be_visible()
    peer('charles5').click()
    expect(panel.locator('h2')).to_contain_text('1535년')
    capture('hayreddinC5')
    back()
    back()
    select_person('엘 시드','elcid')
    panel.locator('select').select_option('1094')
    panel.get_by_text('같은 지역 포함',exact=True).click()
    expect(peer('yusuf')).to_be_visible()
    peer('yusuf').click()
    expect(panel.locator('h2')).to_contain_text('1094년')
    capture('elcid')
    back()
    panel.get_by_text('같은 지역 포함',exact=True).click()
    back()
    select_person('양규','yanggyu')
    panel.locator('select').select_option('1010')
    expect(peer('basilII')).to_be_visible()
    peer('basilII').click()
    expect(panel.locator('h2')).to_contain_text('1010년')
    expect(panel.locator('.co-chart')).to_contain_text('1010~1011년')
    capture('yanggyu')
    back()
    back()
    select_person('야쿠브','yaqub')
    panel.locator('select').select_option('876')
    expect(peer('alfred')).to_be_visible()
    peer('alfred').click()
    expect(panel.locator('h2')).to_contain_text('876년')
    back()
    back()
    select_person('이 순 신','yisunsin')
    year=panel.locator('select')
    year.select_option('1597')
    expect(peer('henriIV')).to_be_visible()
    capture('year1597')
    peer('henriIV').click()
    expect(panel.locator('h2')).to_contain_text('1597년')
    back()
    expect(year).to_have_value('1597')
    back()
    expect(search).to_have_value('이 순 신')
    select_person('제갈량','zhugeliang')
    peer('shapur').click()
    expect(panel.locator('.co-chart')).to_contain_text('224~234년')
    expect(panel.locator('.co-chart')).to_contain_text('생년 미상')
    expect(panel.locator('.co-chart')).not_to_contain_text('206년')
    expect(panel.locator('.co-side').last).to_contain_text('게임상 가정')
    expect(panel.locator('.co-side details[open]')).to_have_count(0)
    capture('ranges')
    back()
    back()
    select_person('조조','caocao')
    expect(panel.locator('.co-row')).to_have_count(0)
    panel.get_by_text('같은 지역 포함',exact=True).click()
    expect(peer('zhugeliang')).to_be_visible()
    assert peer('caocao').count()==0
    peer('zhugeliang').click()
    expect(panel.locator('.co-chart')).to_contain_text('181~220년')
    capture('same-region')
    back()
    expect(panel.locator('[aria-pressed=true]')).to_have_count(1)
    back()
    select_person('아흐모세','ahmoseI')
    expect(panel.locator('.co-note')).to_contain_text('연도 비교 보류')
    expect(panel.locator('.co-row')).to_have_count(0)
    capture('unknown')
    back()
    select_person('게르마니쿠스','germanicus')
    expect(panel.locator('.co-person')).to_contain_text('기원전 15~서기 19년')
    back()
    select_person('오타카르','ottokar')
    fits(320,568)
    back()
    resize(390,844)
    panel.locator('.primary').click()
    expect(panel).to_have_count(0)
    click('간단히')
    page.locator('.century-head').first.click()
    page.locator('.co-launch').click()
    back()
    expect(page.locator('.century-head').first).to_have_attribute('aria-expanded','true')
    assert snapshot()==before
    print('PASS 226 choices, year, region, unknown and estimated times, original view',flush=True)
    click('목록보기')
    page.locator('.catalog-tools input').fill('이순신')
    page.locator('.open-volume[data-id="yisunsin"]').click()
    capture('book')
    compare_button()
    expect(peer('henriIV')).to_be_visible()
    back()
    expect(page.locator('#title-name')).to_contain_text('이순신')
    assert before==snapshot()
    page.evaluate("""()=>{
        const save=(id,step,records)=>localStorage.setItem('yeoljeon-'+id,JSON.stringify({
           version:1,step,records,battle:null,roster:{},savedAt:Date.now()
        }));
        save('yisunsin','luck',{myeongnyang:{turns:5,bonus:[]}});
        save('zhugeliang','crossbowSilk',{});
    }""")
    page.reload()
    page.get_by_text('장수 도감',exact=True).first.wait_for()
    click('열전 선택')
    page.locator('.catalog-tools input').fill('이순신')
    page.locator('.open-volume[data-id="yisunsin"]').click()
    click('지난 장 복습')
    review=page.locator('#review')
    review.locator('button[data-step=myeongnyang]').click()
    before=snapshot()
    review.locator('.co-link').click()
    expect(year).to_have_value('1597')
    peer('henriIV').click()
    back()
    back()
    expect(review.locator('h3')).to_have_text('명량 대첩')
    assert before==snapshot()
    page.reload()
    page.get_by_text('장수 도감',exact=True).first.wait_for()
    click('열전 선택')
    page.locator('.catalog-tools input').fill('제갈량')
    page.locator('.open-volume[data-id="zhugeliang"]').click()
    click('이어서 하기')
    expect(page.locator('#line')).to_contain_text('유비가 하구')
    page.locator('#next').click()
    here=page.locator('#line').inner_text()
    before=snapshot()
    page.locator('#life-map').click()
    page.locator('#story-log .co-link').click()
    expect(year).to_have_value('208')
    year.select_option('')
    peer('shapur').click()
    panel.locator('.primary').click()
    back()
    page.locator('#story-menu').click()
    page.locator('#menu').get_by_text('동시대 세계',exact=True).click()
    expect(year).to_have_value('208')
    panel.get_by_text('같은 지역 포함',exact=True).click()
    peer('caocao').click()
    panel.locator('summary').first.click()
    expect(panel.locator('.co-side').first).to_contain_text('손권을 찾아간 사자')
    capture('role')
    back()
    back()
    back()
    expect(page.locator('#menu')).not_to_be_visible()
    assert page.locator('#line').inner_text()==here
    assert before==snapshot()
    assert not errors,errors
    print('PASS book details, review and dialogue, mobile back, unchanged localStorage',flush=True)
    browser.close()
    server.shutdown()
