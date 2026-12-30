"""곽재우 편 마지막 출전부터 결말·영입·별도 재현까지 격리한 Chrome으로 확인한다."""
import json
import os
from pathlib import Path
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import expect, sync_playwright


# 같은 추천 편성의 모의전으로 앞 5전의 승리 기록과 재도전 경험치를 만든다.
# 장문포는 첫 승리 직전의 출전 병력까지만 사용한다. 전투 상태나 승리 기록은 주입하지 않는다.
fixture = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { books, battles, simulate } from './tools/simulate.mjs';
import { officers } from './data/officers.js';
import { joinedRoster } from './src/battle/muster.js';
import { rosterOf } from './src/battle/growth.js';
import { checkBonus } from './src/battle/events.js';
const book = books.find(b=>b.id==='gwakjaeu');
const records = {}, losses = {};
let roster = {};
for (const {id,battle} of battles(book)) {
  losses[id] = 0;
  while (true) {
    roster = joinedRoster(battle,officers,roster);
    const {state} = simulate(battle,roster);
    if (state.result==='win' && id==='ep138Jangmun') break;
    roster = {...roster,...rosterOf(state)};
    if (state.result==='win') {
      records[id] = {turns:state.turn,bonus:checkBonus(state,battle)};
      break;
    }
    if (++losses[id]>40) throw Error(id+' 재도전 한도 초과');
  }
}
console.log(JSON.stringify({losses,progress:{version:1,step:'ep138JangmunStory',levelPlan:'separated',
  roster,records,battle:null,savedAt:Date.now()}}));
"""]))
assert len(fixture['progress']['records']) == 5 and 'ep138Jangmun' not in fixture['progress']['records']
print('Simulation losses before each victory', fixture['losses'], flush=True)


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
            pass  # 새로고침으로 취소한 파일 요청


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(30000)
    page.set_default_navigation_timeout(90000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    key = 'yeoljeon-gwakjaeu'
    chapter = page.locator('#chapter')
    skip = page.locator('#skip:visible')
    auto = page.get_by_text('자동 전투', exact=True).first
    result = page.locator('#result[open]')

    def click(label):
        page.get_by_text(label, exact=True).first.click()

    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ:
            path = Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(exist_ok=True, parents=True)
            page.wait_for_timeout(350)
            page.screenshot(path=path/(name+'.png'))

    def resize(w, h):
        page.set_viewport_size(dict(width=w, height=h))
        page.wait_for_function("()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'")

    def read(slot=key):
        return page.evaluate('k=>JSON.parse(localStorage.getItem(k))', slot)

    def restart():
        page.reload()
        click('이어서 하기')

    def deploy():
        page.locator('#muster-suggest').click()
        page.locator('#muster-go').click()
        skip.or_(auto).first.wait_for()
        if skip.is_visible():
            skip.click()
        auto.wait_for()

    try:
        page.goto(url)
        if version:
            assert version in page.content()
        page.get_by_text('장수 도감', exact=True).first.wait_for()
        page.evaluate("""([k,save])=>{
          localStorage.setItem(k,JSON.stringify(save));
          localStorage.setItem('yeoljeon-battle-controls',JSON.stringify({manual:4,automatic:4}));
        }""", [key,fixture['progress']])
        restart()
        expect(chapter).to_contain_text('장문포')
        capture('intro')
        skip.click()
        skip.or_(page.locator('#muster-go')).first.wait_for()
        if skip.is_visible():
            skip.click()
        expect(page.locator('#muster-name')).to_contain_text('장문포')
        capture('muster')
        deploy()
        expect(page.locator('#heading')).to_contain_text('장문포')
        first = read()
        assert first['battle']['turn']==1 and 'ep138Jangmun' not in first['records']
        capture('field')
        print('PASS story, muster, recommended formation, first turn', flush=True)
        auto.click()
        while not result.is_visible():
            skip.or_(result).first.wait_for(timeout=120000)
            if skip.is_visible():
                skip.click()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result).to_contain_text('4턴 버티기 성공')
        expect(result.locator('.result-history')).to_contain_text('역사 속 결과')
        expect(result.locator('.growth-list')).to_be_visible()
        history = result.locator('.result-history')
        history.scroll_into_view_if_needed()
        capture('history')
        won = read()
        assert not won['battle'] and len(won['records'])==6
        # 네 턴을 버틴 뒤 다섯 번째 턴 시작에 판정한다. 저장된 수치와 표시 문구를 별도로 검사한다.
        assert won['records']['ep138Jangmun']['turns']==5
        print('PASS win, history, turns', won['records']['ep138Jangmun']['turns'], flush=True)
        restart()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result).to_contain_text('4턴 버티기 성공')
        expect(result.locator('.growth-list')).to_have_count(0)
        assert read()['roster']==won['roster'] and read()['records']==won['records']
        page.locator('#again').click()
        expect(chapter).to_have_text('전투 뒤 · 장문포로 돌아온 배')
        assert read()['aftermath']=='ep138Jangmun'
        page.locator('#inquiry-open').click()
        page.locator('#inquiry-options button').first.click()
        page.locator('#inquiry-evidence summary').click()
        assert page.locator('#inquiry-evidence a').first.get_attribute('href').startswith('https://')
        capture('evidence')
        page.locator('#inquiry form button').click()
        skip.click()
        expect(chapter).to_contain_text('화왕산성')
        restart()
        expect(chapter).to_contain_text('화왕산성')
        assert read()['roster']==won['roster'] and read()['records']==won['records']
        print('PASS reload, no repeated growth, inquiry, next chapter', flush=True)
        skip.click()
        expect(chapter).to_have_text('성 아래를 지나간 군대')
        skip.click()
        expect(chapter).to_have_text('망우정 앞의 물살')
        capture('ending')
        skip.click()
        free = page.locator('button:visible').filter(has_text='전투 골라 하기')
        free.wait_for()
        finished = read()
        assert finished['step']=='end' and finished['records']==won['records']
        assert 'gwakjaeu' in read('yeoljeon-mine')['officers']
        click('지난 장 복습')
        review = page.locator('#review')
        expect(review.locator('.review-list button')).to_have_count(16)
        expect(review.locator('.review-list .fight')).to_have_count(6)
        expect(review.locator('button[data-step=ep138x2]:not(.fight)')).to_have_count(1)
        expect(review.locator('[data-step=ep138Jangmun]')).to_contain_text('4턴 버팀')
        review.locator('[data-step=ep138Jangmun]').click()
        expect(review.locator('.review-score')).to_contain_text('4턴 버티기 성공')
        review.locator('.study-one').click()
        review.get_by_text('풀이 보기', exact=True).click()
        expect(review.locator('.study-sources a').first).to_be_visible()
        review.get_by_text('읽던 장으로', exact=True).click()
        review.get_by_text('목록', exact=True).click()
        review.get_by_text('닫기', exact=True).click()
        assert read()==finished
        print('PASS ending, recruitment, completed chapters and study', flush=True)
        free.click()
        replay = page.locator('button:visible').filter(has_text='가상 재현 · 화왕산성')
        replay.wait_for()
        capture('replay')
        replay.click()
        expect(page.locator('#muster-name')).to_contain_text('화왕산성')
        resize(844,390)
        deploy()
        expect(page.locator('#heading')).to_contain_text('화왕산성')
        separate = read(key+'-free')
        assert separate['step']=='ep138x2' and separate['battle']['turn']==1
        assert read()==finished
        restart()
        auto.wait_for()
        expect(page.locator('#heading')).to_contain_text('화왕산성')
        assert read(key+'-free')['battle']['start']==separate['battle']['start']
        assert read()==finished
        resize(1280,800)
        capture('replay-field')
        assert not errors, errors
        print('PASS separate replay, reload, unchanged campaign',version or 'local', flush=True)
    except Exception:
        print('Page errors', errors, 'Current view', page.locator('body').inner_text()[:550])
        raise
    finally:
        browser.close()
        server.shutdown()
