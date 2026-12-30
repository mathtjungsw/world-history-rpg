"""격리된 Chrome에서 전투, 결과창과 전투 뒤 장면의 두 가지 이어하기, 재시도를 점검한다."""
import json
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import expect, sync_playwright

# 기존 모의전으로 목표 달성 또는 패배 직전의 저장을 만든다. 레벨은 빠른 승리 재현용이다.
fixtures = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { chronicles } from './data/chronicles.js';
import { officers } from './data/officers.js';
import { joinedRoster } from './src/battle/muster.js';
import { simulate } from './tools/simulate.mjs';
function fixture(hero,step,level) {
  const data = chronicles.find(b=>b.id===hero).steps.find(s=>s.id===step).battle;
  const roster = joinedRoster(data,officers,{});
  if (level) for (const info of Object.values(roster)) info.level=level;
  let battle;
  const {state} = simulate(data,roster,undefined,s=>{battle=structuredClone(s)});
  return {result:state.result, hero, step, roster, battle, records:{},version:1,introduced:step,savedAt:Date.now()};
}
console.log(JSON.stringify([fixture('caesar','pharsalus',175),fixture('caesar','pharsalus',1),fixture('caocao','chibi',175)]));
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
    context = browser.new_context(viewport=dict(width=360, height=740), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(60000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.get_by_text('장수 도감', exact=True).first.wait_for()

    def click(s):
        page.get_by_text(s, exact=True).first.click()

    def load(saved):
        page.evaluate("""({hero,result,...data})=>{
          localStorage.clear();
          localStorage.setItem('yeoljeon-battle-controls', JSON.stringify({manual:4,automatic:4}));
          localStorage.setItem('yeoljeon-'+hero, JSON.stringify(data));
        }""", saved)
        page.reload()
        click('이어서 하기')

    def read(hero):
        return page.evaluate("key=>JSON.parse(localStorage.getItem('yeoljeon-'+key))", hero)

    dialog = page.locator('#result[open]')
    again = page.locator('#again')
    history = page.locator('#result .result-history')

    def resize(w, h):
        page.set_viewport_size(dict(width=w,height=h))
        # 화면을 돌린 직후에는 resize가 아직 도착하지 않아 이전 세로 높이가 남을 수 있다.
        page.wait_for_function("""h=>document.documentElement.style.getPropertyValue('--app-height')===h+'px'""",
                               arg=h, timeout=10000)

    def fits():
        assert dialog.evaluate("""d=>{
          let b=d.querySelector('#result-body'),a=d.querySelector('#again').getBoundingClientRect();
          return d.scrollHeight<=d.clientHeight+1 && b.scrollWidth<=b.clientWidth+1 &&
              a.bottom<=innerHeight && a.top>=0;
        }""")

    def finish(fixture):
        load(fixture)
        click('자동 전투')
        dialog.wait_for()
        fits()

    win, loss, retreat = fixtures
    assert win['result']=='win' and win['battle']['turn']==3
    finish(win)
    inquiry = page.locator('#inquiry-open')
    expect(inquiry).to_be_hidden()
    expect(dialog.locator('h2')).to_have_text('작전 성공')
    expect(history).to_contain_text('역사 속 결과')
    expect(history.locator('article')).to_have_count(2)
    expect(history.locator('article').first).to_contain_text('4턴')
    expect(history.locator('article').last).to_contain_text('6턴')
    assert history.locator('a').get_attribute('href').startswith('https://')
    expect(dialog.locator('.growth-list')).to_be_visible()
    history.locator('summary').click()
    fits()
    expect(history.locator('article').last).to_be_visible()
    saved = read('caesar')
    assert saved['records']['pharsalus']['turns']==3 and not saved['battle']
    page.reload()
    click('이어서 하기')
    dialog.wait_for()
    expect(history.locator('article')).to_have_count(2)
    expect(dialog.locator('.growth-list')).to_have_count(0)
    for w,h in [(320,568),(844,390),(1280,800)]:
        resize(w,h)
        fits()
    chapter = page.locator('#chapter')
    again.click()
    expect(chapter).to_have_text('전투 뒤 · 파르살루스 전투')
    expect(inquiry).to_be_visible()
    inquiry.click()
    page.locator('#inquiry-options button').first.click()
    page.locator('#inquiry form button').click()
    expect(page.locator('#source')).to_have_text('각색')
    first_line = page.locator('#line').inner_text()
    page.locator('#next').click()
    expect(page.locator('#speaker-name')).to_have_text('카이사르')
    expect(page.locator('#line')).to_contain_text('편지')
    page.reload()
    click('이어서 하기')
    expect(chapter).to_have_text('전투 뒤 · 파르살루스 전투')
    expect(page.locator('#line')).to_have_text(first_line)
    expect(dialog).to_have_count(0)
    assert read('caesar')['aftermath']=='pharsalus'
    review = page.locator('#review')
    page.locator('#story-menu').click()
    click('지난 장 복습')
    expect(review).to_be_visible()
    expect(review.locator('[data-step="pharsalus"]')).to_have_count(0)
    review.get_by_text('닫기',exact=True).click()
    page.locator('#menu').get_by_text('닫기',exact=True).click()
    for w,h in [(320,568),(360,740),(844,390),(1280,800)]:
        resize(w,h)
        assert page.locator('#next').evaluate("""b=>{
          let r=b.getBoundingClientRect();
          return r.bottom<=innerHeight+1 && r.right<=innerWidth+1 && document.documentElement.scrollWidth<=innerWidth;
        }""")
    page.locator('#skip').click()
    expect(chapter).not_to_contain_text('전투 뒤')
    after = read('caesar')
    expect(inquiry).to_be_hidden()
    assert not after.get('aftermath')
    assert after['step']=='wished' and after['roster']==saved['roster'] and after['records']==saved['records']
    page.locator('#story-menu').click()
    click('지난 장 복습')
    review.locator('[data-step="pharsalus"]').click()
    expect(review.locator('.review-score')).to_contain_text('3턴')
    expect(review).to_contain_text('지나친 기록')
    expect(review).to_contain_text('전투 뒤')
    expect(review.locator('.review-history')).to_contain_text('역사 속 결과')
    review.get_by_text('목록',exact=True).click()
    review.get_by_text('닫기',exact=True).click()
    page.locator('#menu').get_by_text('닫기',exact=True).click()
    assert read('caesar')==after

    resize(390,844)
    assert loss['result']=='lose'
    finish(loss)
    expect(inquiry).to_be_hidden()
    expect(history).to_have_count(0)
    expect(again).to_have_text('다시 하기')
    assert not read('caesar')['records']
    again.click()
    page.locator('#muster-go').wait_for()
    expect(history).to_have_count(0)

    assert retreat['result']=='win'
    finish(retreat)
    expect(history).to_contain_text('적벽에서 패했다')
    expect(again).to_have_text('계속하기')
    again.click()
    expect(chapter).to_have_text('전투 뒤 · 적벽의 불길')
    expect(inquiry).to_be_visible()
    expect(page.locator('#source')).to_have_text('각색')
    page.locator('#next').click()
    expect(page.locator('#speaker-name')).to_have_text('조조')
    page.locator('#next').click()
    expect(chapter).not_to_contain_text('전투 뒤')
    assert read('caocao')['step']=='huarong'
    expect(inquiry).to_be_hidden()
    expect(page.locator('#source')).not_to_contain_text('지난 전투')

    # 마지막 카누를 마친 자리에서 복원한다. 다음 장의 시간이나 역할을 앞당기지 않는다.
    load(dict(hero='cuauhtemoc', step='ep179x3', aftermath='ep179x3', battle=None,
              records={'ep179x3':dict(turns=3,bonus=[])}, roster={}, version=1, savedAt=saved['savedAt']))
    expect(chapter).to_have_text('전투 뒤 · 마지막 카누')
    expect(page.locator('#life-map')).to_contain_text('1521년 8월 13일')
    expect(page.locator('#life-map')).to_contain_text('텍스코코호')
    expect(page.locator('#source')).to_have_text('각색')
    page.locator('#skip').click()
    expect(chapter).not_to_contain_text('전투 뒤')
    # 10묶음에서 복원한 포로가 된 직후와 원정 장면도 순서대로 지나야 한다.
    assert read('cuauhtemoc')['step']=='ep179Paddle'
    expect(chapter).to_contain_text('노를 놓은 까닭')
    page.locator('#skip').click()
    assert read('cuauhtemoc')['step']=='ep179Captive'
    expect(chapter).to_contain_text('돌아오지 못한 길')
    page.locator('#skip').click()
    assert read('cuauhtemoc')['step']=='farewell'
    page.locator('#next').click()
    expect(page.locator('#speaker')).not_to_be_visible()
    assert not errors, errors
    browser.close()
    server.shutdown()
    print('파르살루스 3턴 승리, 결과·전투 뒤 복원, 건너뛰기, 패배와 재도전, 적벽 탈출과 다음 장 통과')
