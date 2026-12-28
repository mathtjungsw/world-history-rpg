"""격리된 Chrome에서 실제 전투의 마지막 행동, 결과창, 이어하기와 재시도를 점검한다."""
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
console.log(JSON.stringify([fixture('caesar','pharsalus',110),fixture('caesar','pharsalus',1),fixture('caocao','chibi',130)]));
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
    page.set_default_timeout(20000)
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
        page.set_viewport_size(dict(width=w,height=h))
        fits()
    again.click()
    page.locator('#story:visible').wait_for()
    after = read('caesar')
    assert after['step']=='wished' and after['roster']==saved['roster'] and after['records']==saved['records']

    page.set_viewport_size(dict(width=390,height=844))
    finish(loss)
    expect(history).to_have_count(0)
    expect(again).to_have_text('다시 하기')
    assert not read('caesar')['records']
    again.click()
    page.locator('#muster-go').wait_for()
    expect(history).to_have_count(0)

    finish(retreat)
    expect(history).to_contain_text('적벽에서 패했다')
    expect(again).to_have_text('계속하기')
    again.click()
    page.locator('#story:visible').wait_for()
    assert read('caocao')['step']=='huarong'
    expect(page.locator('#source')).not_to_contain_text('지난 전투')
    assert not errors, errors
    browser.close()
    server.shutdown()
    print('파르살루스 3턴 승리와 결과 복원, 패배와 재도전, 적벽 탈출과 다음 장 통과')
