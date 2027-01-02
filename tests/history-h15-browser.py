"""격리된 Chrome에서 28개 사건의 관점, 인물 관계와 읽던 자리 복귀를 검사한다."""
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
with ThreadingHTTPServer(('127.0.0.1', int(os.environ.get('CHECK_PORT','8515'))), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(12000)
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


    cases, saves=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {viewpoints} from './src/viewpoints.js';
      const saves={};
      for (const [id,step,slot,turns] of [['caocao','end',0,5],['caocao','chibi',1,8],
                 ['zhouyu','zyFastStory',0,4],['zhugeliang','crossbowSilk',0,6],['liubei','end',1,9]]){
        const b=chronicles.find(b=>b.id===id);
        const stop=step==='end'?b.steps.length:b.steps.findIndex(s=>s.id===step);
        if(stop<1) throw Error(step);
        const records=Object.fromEntries(b.steps.slice(0,stop).filter(s=>s.battle).map(s=>[s.id,{turns,bonus:[]}]));
        saves[b.saveKey+(slot?'-slot1':'')]={version:1,step,battle:null,records,roster:{},savedAt:Date.now()};
      }
      console.log(JSON.stringify([viewpoints,saves]));
    """]))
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

    def fits(w,h,sel='#viewpoints'):
        resize(w,h)
        page.wait_for_function("()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'")
        modal=page.locator(sel)
        assert modal.evaluate("""n=>[n,...n.querySelectorAll('section,article,button,.view-index,.review-body,a,header,footer')].every(el=>
            el.scrollWidth<=el.clientWidth+2 && el.getBoundingClientRect().left>=0 &&
            el.getBoundingClientRect().right<=innerWidth+1)"""),(w,h,sel)
        expect(modal.locator('footer button,.review-nav button').last).to_be_in_viewport()

    def back():
        page.go_back()
        page.wait_for_function("()=>history.state?.yeoljeonBack==='game'")

    def open_book(name):
        click('열전 선택')
        page.locator('.catalog-tools input').fill(name)
        hero={'조조':'caocao','제갈량':'zhugeliang'}[name]
        page.locator('.open-volume[data-id="'+hero+'"]').click()
        expect(page.locator('#title-name')).to_contain_text(name+' 편')

    view=page.locator('#viewpoints')
    body=view.locator('.view-body')
    nested=page.locator('#related-review')
    click('열전 선택')
    click('사건 연표')
    capture('events')
    before=snapshot()
    page.locator('.view-hub').click()
    expect(view.locator('[data-event]')).to_have_count(28)
    capture('index')
    for case in cases:
        entry=view.locator('[data-event="'+case['id']+'"]')
        entry.scroll_into_view_if_needed()
        old=body.evaluate('el=>el.scrollTop')
        entry.click()
        expect(view.locator('h2')).to_have_text(case['title'])
        expect(view.locator('.view-card')).to_have_count(len(case['people']))
        fits(390,844)
        capture(case['id'])
        for w,h in [(320,568),(844,390),(1280,800)]:
            fits(w,h)
        if case['id']=='waterloo':
            capture('desktop')
        resize(390,844)
        for person in case['people']:
            card=view.locator('[data-book="'+person['book']+'"]')
            expect(card.locator('a')).to_have_attribute('href',person['source'][1])
            card.locator('button').click()
            expect(view.locator('.view-locked')).to_be_visible()
            expect(view.locator('[data-step]')).to_have_count(0)
            fits(320,568)
            if person['book']=='shimazu':
                fits(390,844)
                capture('unread')
            resize(390,844)
            view.locator('.view-back').click()
        back()
        expect(entry).to_be_visible()
        assert abs(body.evaluate('el=>el.scrollTop')-old)<=2
    back()
    expect(view).to_have_count(0)
    query=page.locator('.event-tools input')
    query.fill('노량')
    cards=page.locator('.event-card')
    expect(cards).to_have_count(2)
    page.locator('.event-extra').click()
    expect(cards).to_have_count(4)
    expect(page.locator('.event-grid')).not_to_contain_text('내 죽음을')
    cards.filter(has_text='대장선 위에서').locator('summary').click()
    expect(page.locator('.event-grid')).not_to_contain_text('전투 지휘 중 전사')
    query.fill('워털루')
    expect(cards).to_have_count(3)
    page.locator('#title').evaluate('el=>el.scrollTop=0')
    capture('after-waterloo')
    cards.first.locator('.view-link').click()
    expect(view.locator('.view-card').first).to_have_attribute('data-book','napoleon')
    view.locator('footer .primary').click()
    expect(query).to_have_value('워털루')
    expect(cards.first.locator('.event-map canvas')).to_be_visible()
    assert before==snapshot()
    print('PASS 28 events, 70 appearances, locked chapters, search, small/mobile/landscape/desktop',flush=True)

    page.evaluate("saves=>{ for(const [k,v] of Object.entries(saves))localStorage.setItem(k,JSON.stringify(v)) }",saves)
    page.reload()
    page.get_by_text('장수 도감',exact=True).first.wait_for()
    click('열전 선택')
    click('사건 연표')
    query.fill('적벽')
    caocao=cards.filter(has_text='조조 편').first
    caocao.locator('.event-actions button').last.click()
    page.locator('#review .view-link').click()
    view.locator('[data-book="caocao"] button').click()
    expect(view.locator('[data-step="ccRed"]')).to_have_count(1)
    expect(view.locator('[data-step="chibi"]')).to_have_count(1)
    view.locator('footer .primary').click()
    back()
    expect(page.locator('#review .review-list button')).to_have_count(1)
    back()
    click('뒤로')
    click('장수 도감')
    click('조조')
    page.locator('.life-open').click()
    page.locator('.life-record nav button').nth(1).click()
    page.locator('.life-record [data-step="ruin"]').click()
    expect(nested.locator('.review-page')).to_be_visible()
    back()
    expect(page.locator('.life-record nav [aria-pressed=true]')).to_have_text('인물 관계')
    page.locator('.life-record header button').click()
    expect(page.locator('.life-open')).to_be_visible()
    page.reload()
    page.get_by_text('장수 도감',exact=True).first.wait_for()
    open_book('조조')
    before=snapshot()
    click('적벽 대전 · 다른 시선')
    expect(view.locator('.view-card').first).to_have_attribute('data-book','caocao')
    back()
    page.get_by_role('button',name='완독 해설').click()
    life=page.locator('.life-record')
    life.locator('nav button').nth(1).click()
    expect(life.locator('.view-link')).to_have_count(6)
    capture('ties')
    life.locator('[data-step="ruin"]').click()
    expect(nested.locator('.review-page')).to_be_visible()
    back()
    expect(nested).to_have_count(0)
    expect(life.locator('nav [aria-pressed=true]')).to_have_text('인물 관계')
    life.locator('header button').click()
    click('지난 장 복습')
    review=page.locator('#review')
    review.locator('select').select_option('1')
    review.locator('[data-step="ccRed"]').click()
    expect(review.locator('.review-score')).to_contain_text('8턴')
    review.locator('.view-link').click()
    view.locator('[data-book="caocao"] button').click()
    expect(view.locator('[data-step="chibi"]')).to_have_count(0)
    expect(view.locator('.view-past')).to_contain_text('저장 1')
    back()
    view.locator('[data-book="liubei"] button').click()
    expect(view.locator('.view-locked')).to_be_visible()
    back()
    view.locator('[data-book="zhouyu"] button').click()
    expect(view.locator('[data-step="zyFastStory"]')).to_have_count(0)
    capture('zhouyu')
    view.locator('[data-step="chibi"]').click()
    expect(nested.locator('.review-score')).to_contain_text('4턴')
    expect(nested.locator('h3')).to_have_text('적벽의 불배')
    assert page.evaluate("()=>document.querySelectorAll('dialog[open]').length")>=3
    capture('related')
    fits(844,390,'#related-review')
    capture('landscape')
    back()
    expect(nested).to_have_count(0)
    expect(view.locator('.view-past')).to_be_visible()
    back()
    expect(view.locator('.view-cards')).to_be_visible()
    back()
    expect(view).to_have_count(0)
    expect(review.locator('.review-score')).to_contain_text('8턴')
    expect(review.locator('select')).to_have_value('1')
    assert snapshot()==before
    print('PASS life record, manual archive, nested comparison, automatic archive and read-only returns',flush=True)
    resize(390,844)
    page.reload()
    page.get_by_text('장수 도감',exact=True).first.wait_for()
    open_book('제갈량')
    click('이어서 하기')
    expect(page.locator('#line')).to_contain_text('유비가 하구')
    page.locator('#next').click()
    here=page.locator('#line').inner_text()
    before=snapshot()
    page.locator('#life-map').click()
    page.locator('#log-lines .view-link').click()
    expect(view.locator('.view-card').first).to_have_attribute('data-book','zhugeliang')
    capture('envoy')
    view.locator('[data-book="zhugeliang"] button').click()
    expect(view.locator('[data-step]')).to_have_count(0)
    view.locator('footer .primary').click()
    expect(page.locator('#story-log')).to_be_visible()
    back()
    page.locator('#story-menu').click()
    page.locator('#menu').get_by_text('적벽 대전 · 다른 시선',exact=True).click()
    view.locator('[data-book="caocao"] button').click()
    view.locator('[data-step="chibi"]').click()
    expect(nested.locator('.review-score')).to_contain_text('5턴')
    nested.locator('.review-nav .primary').click()
    view.locator('footer .primary').click()
    back()
    expect(page.locator('#menu')).not_to_be_visible()
    assert page.locator('#line').inner_text()==here
    assert before==snapshot()
    capture('return')
    assert not errors,errors
    print('PASS in-story menu, timeline, original line, localStorage unchanged',flush=True)
    browser.close()
    server.shutdown()
