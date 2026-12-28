"""Chrome의 격리된 임시 저장에서 지난 장 복습의 열람 범위와 복귀를 확인한다."""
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

    dialog = page.locator('#review')
    body = dialog.locator('.review-body')
    tabs = dialog.locator('.review-tabs')
    nav = dialog.locator('.review-nav')
    entry = page.get_by_text('지난 장 복습',exact=True)
    listing = dialog.locator('.review-list')
    heading = dialog.locator('h3')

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
        }""", [hero,step,slot,{} if step=='ep115Rabbit' else fixtures[hero]])
        page.reload()
        page.locator('.pick').filter(has_text=names[hero]).wait_for()

    def fits(w,h):
        page.set_viewport_size(dict(width=w,height=h))
        page.wait_for_function("""()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'""")
        assert dialog.evaluate("""el=>[el,...el.querySelectorAll('button, .review-body, .review-page, select')].every(n=>{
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

    seed('yisunsin','luck')
    open_book('yisunsin')
    saved = snapshot()
    expect(listing.locator('button').first).to_have_attribute('data-step','myeongnyang')
    expect(listing).not_to_contain_text('노량')
    capture('chapters')
    tabs.locator('button').last.click()
    expect(listing.locator('button:not(.fight)')).to_have_count(0)
    capture('battles')
    select('myeongnyang')
    expect(heading).to_have_text('명량 대첩')
    expect(button('다음 장')).to_be_disabled()
    expect(dialog.locator('.review-score')).to_contain_text('작전 성공')
    expect(dialog.locator('.review-history')).to_contain_text('역사 속 결과')
    capture('report')
    button('시기와 장소의 근거').click()
    expect(body.locator('.history-time a')).to_be_visible()
    button('시기와 장소의 근거').click()
    button('역사 탐구 해설').click()
    expect(body.locator('.review-interpretation')).to_have_count(2)
    button('큰 글씨').click()
    for w,h in [(320,568),(360,740),(390,844),(844,390),(1280,800)]:
        fits(w,h)
    button('이전 장').click()
    expect(heading).to_have_text('벽파진 해전')
    button('다음 장').click()
    expect(heading).to_have_text('명량 대첩')
    page.go_back()
    expect(listing).to_be_visible()
    expect(tabs.locator('button').last).to_have_attribute('aria-pressed','true')
    fits(320,568)
    page.go_back()
    expect(dialog).to_have_count(0)
    assert snapshot()==saved

    page.set_viewport_size(dict(width=390,height=844))
    seed('liubang','xingyang-after',True)
    open_book('liubang')
    saved = snapshot()
    expect(dialog.locator('select option')).to_have_count(2)
    select('xingyang')
    expect(body).to_contain_text('회상 · 유방을 대신한 기신')
    button('회상 · 유방을 대신한 기신').click()
    expect(body.locator('.voice-note').first).to_be_visible()
    button('목록').click()
    dialog.locator('select').select_option('1')
    expect(listing.locator('button')).to_have_count(1)
    select('youth')
    expect(body).to_contain_text('선택별 답변')
    body.locator('.review-replies summary').first.click()
    expect(body.locator('.review-replies details[open]')).to_contain_text('뻔뻔함')
    page.keyboard.press('Escape')
    expect(listing).to_be_visible()
    button('닫기').click()
    assert snapshot()==saved
    page.get_by_text('이어서 하기',exact=True).first.click()
    page.locator('#story-menu').click()
    original = page.locator('#line').inner_text()
    saved = snapshot()
    page.locator('#menu').get_by_text('지난 장 복습',exact=True).click()
    expect(dialog.locator('select')).to_have_count(0)
    select('xingyang')
    page.go_back()
    expect(listing).to_be_visible()
    page.go_back()
    expect(dialog).to_have_count(0)
    expect(page.locator('#menu')).to_be_visible()
    page.locator('#menu').get_by_text('닫기',exact=True).click()
    expect(page.locator('#line')).to_have_text(original)
    assert snapshot()==saved

    seed('gimchunchu','ep115Rabbit')
    open_book('gimchunchu')
    saved = snapshot()
    expect(listing.locator('button')).to_have_count(2)
    select('ep115x0')
    expect(body).to_contain_text('예순 날')
    expect(body.locator('.review-score')).to_have_count(0)
    capture('story')
    button('목록').click()
    button('닫기').click()
    assert snapshot()==saved
    page.get_by_text('이어서 하기',exact=True).first.click()
    page.locator('#skip').click()
    expect(page.locator('#story')).to_be_visible()
    seed('gimchunchu','farewell')
    page.locator('.pick').filter(has_text=names['gimchunchu']).click()
    page.get_by_text('이어서 하기',exact=True).first.click()
    page.locator('#skip').click()
    expect(page.locator('#story')).to_be_hidden()
    entry.click()
    saved = snapshot()
    expect(listing.locator('button')).to_have_count(20)
    select('farewell')
    expect(heading).to_have_text('돌려보낼 수 없는 답장')
    button('목록').click()
    button('닫기').click()
    assert snapshot()==saved
    assert not errors, errors
    browser.close()
    server.shutdown()
    print('H9 복습 목록, 진행 잠금, 전투·대화·자료, 크기 5종, 두 저장 분리, 모바일 뒤로 가기, 저장 불변 확인',version or 'local')
