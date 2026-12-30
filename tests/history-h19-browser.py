"""Chrome의 격리된 임시 저장에서 자율 복습의 출제·해설·저장 경계와 복귀를 확인한다."""
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import expect, sync_playwright


import json
import subprocess

names = {'liubang':'유방','yisunsin':'이순신','gimchunchu':'김춘추'}
fixtures = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {chronicles} from './data/chronicles.js';
const fixtures = {};
for(const [hero,step] of Object.entries({liubang:'xingyang-after',yisunsin:'luck',gimchunchu:'farewell'})){
  const b=chronicles.find(b=>b.id===hero);
  const previous=b.steps.slice(0,b.steps.findIndex(s=>s.id===step));
  fixtures[hero]=Object.fromEntries(previous.filter(s=>s.battle).map(s=>[s.id,{
    turns:5,bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
  }]));
}
console.log(JSON.stringify(fixtures));
"""]))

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
    page.set_default_timeout(26000)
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
    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ:
            path = Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(parents=True,exist_ok=True)
            page.wait_for_timeout(220)
            page.screenshot(path=path/(name+'.png'))

    dialog = page.locator('#review')
    body = dialog.locator('.review-body')
    tabs = dialog.locator('.review-tabs')
    nav = dialog.locator('.review-nav')
    entry = page.get_by_text('지난 장 복습',exact=True)
    listing = dialog.locator('.review-list')
    heading = dialog.locator('h3').first

    def snapshot():
        return page.evaluate('()=>Object.fromEntries(Object.entries(localStorage).sort())')

    def seed(hero, step, slot=False):
        page.evaluate("""([hero,current,manual,records])=>{
          localStorage.clear();
          const save = {version:1, step:current, records, battle:null, roster:{}, savedAt:Date.now()};
          localStorage.setItem('yeoljeon-'+hero,JSON.stringify(save));
          if (manual) localStorage.setItem('yeoljeon-'+hero+'-slot1', JSON.stringify({
            ...save,step:'uprising',records:{}
          }));
        }""", [hero,step,slot,{} if step in ('ep115Rabbit','upright') else fixtures[hero]])
        page.reload()
        page.locator('.pick').filter(has_text=names[hero]).wait_for()

    def fits(w,h):
        page.set_viewport_size(dict(width=w,height=h))
        page.wait_for_function("""()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'""")
        assert dialog.evaluate("""el=>[el,...el.querySelectorAll('button, .review-body, .review-page, select, .study, .study > *, .study-sources a')].every(n=>{
          const r=n.getBoundingClientRect();
          return n.scrollWidth<=n.clientWidth+1 && r.left>=-1 && r.right<=innerWidth+1;
        })"""), (w,h)
        expect(nav.locator('button').first).to_be_in_viewport()
        assert body.evaluate('el=>el.clientHeight>60')

    def open_book(hero):
        page.locator('.pick').filter(has_text=names[hero]).click()
        entry.click()
        expect(dialog).to_be_visible()

    def select(step):
        listing.locator(f'[data-step="{step}"]').click()
        expect(heading).to_be_visible()

    def button(text):
        return dialog.get_by_text(text,exact=True).first

    def mode(kind):
        dialog.locator('.study-mode[data-kind="'+kind+'"]').click()
        expect(choices).to_have_count(2)

    def check_links():
        links = dialog.locator('.study-sources a')
        assert links.count() > 0
        for link in links.all():
            assert link.get_attribute('href').startswith(('https://','http://'))
            assert link.get_attribute('target') == '_blank'
            assert 'noopener' in link.get_attribute('rel')
        expect(dialog.locator('.study-reason')).to_have_count(2)
        expect(dialog.locator('.study-reason.supported')).to_have_count(1)

    # 새로고침과 실제 브라우저 뒤로 가기 사이에 기존 데이터가 유지되는지도 본다.
    launch=dialog.locator('.study-launch')
    choices=dialog.locator('.study-choice')
    study=dialog.locator('.study')
    seed('yisunsin','luck')
    open_book('yisunsin')
    saved=snapshot()
    capture('list')
    tabs.locator('button').last.click()
    select('myeongnyang')
    capture('report')
    dialog.locator('.study-one').click()
    expect(heading).to_contain_text('명량')
    expect(study).not_to_contain_text('노량')
    capture('question')
    fits(320,568)
    button('큰 글씨').click()
    fits(320,568)
    capture('large')
    button('큰 글씨').click()
    fits(390,844)
    choices.filter(has_text='양옆으로').click()
    check_links()
    expect(dialog.locator('.supported')).to_contain_text('수적으로')
    expect(dialog.locator('.study-reason:not(.supported)')).to_contain_text('내 선택')
    capture('answer')
    dialog.locator('.study-read').scroll_into_view_if_needed()
    capture('sources')
    offset=body.evaluate('el=>el.scrollTop')
    dialog.locator('.study-read').click()
    expect(heading).to_have_text('명량 대첩')
    expect(body.locator('.review-history')).to_be_visible()
    page.go_back()
    expect(dialog.locator('.study-read')).to_be_visible()
    assert abs(offset-body.evaluate('el=>el.scrollTop'))<3
    button('결과 보기').click()
    expect(dialog.locator('.study-retry')).to_be_visible()
    dialog.locator('.study-retry').click()
    choices.filter(has_text='수적으로').click()
    expect(dialog.locator('.study-result')).to_contain_text('맞았어요')
    button('결과 보기').click()
    expect(dialog.locator('.study-retry')).to_have_count(0)
    button('읽던 장으로').click()
    expect(heading).to_have_text('명량 대첩')
    page.go_back()
    expect(tabs.locator('button').last).to_have_attribute('aria-pressed','true')
    expect(listing.locator('button:not(.fight)')).to_have_count(0)
    assert snapshot()==saved
    print('PASS single question, correct/wrong, explanations, source, nested return and retry',flush=True)

    tabs.locator('button').first.click()
    launch.click()
    expect(dialog.locator('.study-mode')).to_have_count(3)
    capture('menu')
    mode('order')
    capture('order')
    button('풀이 보기').click()
    check_links()
    expect(dialog.locator('.study-read')).to_have_count(2)
    capture('dates')
    fits(844,390)
    capture('landscape')
    fits(1280,800)
    capture('desktop')
    page.keyboard.press('Escape')
    expect(dialog.locator('.study-mode')).to_have_count(3)
    fits(390,844)
    mode('mix')
    expect(study).to_have_attribute('data-kind','inquiry')
    seen=set()
    for i in range(5):
        expect(study.locator('.study-meta')).to_contain_text(f'0{i+1} / 05')
        assert '노량' not in study.inner_text()
        question=(heading.inner_text(),tuple(sorted(choices.locator('b').all_inner_texts())))
        assert question not in seen
        seen.add(question)
        if i in (0,3):
            button('건너뛰기').click()
        else:
            choices.first.click()
            check_links()
            button('결과 보기' if i==4 else '다음 문제').click()
    expect(dialog.locator('.study-summary')).to_have_count(5)
    expect(dialog.locator('.study-totals b').last).to_have_text('2')
    capture('summary')
    dialog.locator('.study-summary').first.click()
    check_links()
    button('결과로 돌아가기').click()
    button('다음 5문제').click()
    assert (heading.inner_text(),tuple(sorted(choices.locator('b').all_inner_texts()))) not in seen
    for _ in range(5):
        button('건너뛰기').click()
    expect(dialog.locator('.study-totals b').last).to_have_text('5')
    dialog.locator('.study-retry').click()
    expect(study.locator('.study-meta')).to_contain_text('01 / 05')
    page.go_back()
    expect(dialog.locator('.study-mode')).to_have_count(3)
    page.go_back()
    expect(listing).to_be_visible()
    button('닫기').click()
    assert snapshot()==saved
    print('PASS mix, chronological evidence, skip, summary, next set, 4 viewports, hardware back',flush=True)

    seed('liubang','xingyang-after',True)
    open_book('liubang')
    saved=snapshot()
    dialog.locator('select').select_option('1')
    expect(listing.locator('button')).to_have_count(1)
    launch.click()
    expect(dialog.locator('.study-mode')).to_have_count(1)
    capture('manual')
    mode('inquiry')
    expect(study).to_contain_text('패현의 젊은이')
    expect(study).not_to_contain_text('형양')
    button('건너뛰기').click()
    dialog.locator('.study-retry').click()
    choices.first.click()
    check_links()
    button('목록으로').click()
    expect(dialog.locator('select')).to_have_value('1')
    button('닫기').click()
    assert snapshot()==saved
    page.get_by_text('이어서 하기',exact=True).first.click()
    page.locator('#story-menu').click()
    original = page.locator('#line').inner_text()
    saved = snapshot()
    page.locator('#menu').get_by_text('지난 장 복습',exact=True).click()
    expect(dialog.locator('select')).to_have_count(0)
    launch.click()
    mode('inquiry')
    choices.last.click()
    button('목록으로').click()
    button('닫기').click()
    page.locator('#menu').get_by_text('닫기',exact=True).click()
    expect(page.locator('#line')).to_have_text(original)
    assert snapshot()==saved
    print('PASS manual slot, menu, original line, localStorage unchanged',flush=True)

    seed('gimchunchu','ep115Rabbit')
    open_book('gimchunchu')
    saved=snapshot()
    launch.click()
    mode('inquiry')
    capture('story')
    button('풀이 보기').click()
    check_links()
    assert snapshot()==saved
    button('목록으로').click()
    button('닫기').click()
    seed('yisunsin','upright')
    open_book('yisunsin')
    expect(launch).to_have_count(0)
    expect(body).to_contain_text('아직')
    capture('empty')
    expect(listing.locator('button')).to_have_count(1)
    assert not errors,errors
    browser.close()
    server.shutdown()
    print('PASS story-only and empty states',version or 'local')
