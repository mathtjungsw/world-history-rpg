"""220편. 격리된 로컬 서버에서 새 게임·재도전·전황·결말과 구판 저장을 점검한다."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
import shutil
import subprocess
from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    # 구판도 로컬 서버로 내려받아 실제 게임과 같은 방식으로 연다.
    previous = {}
    served = set()

    def do_GET(self):
        name = self.path.split('?', 1)[0].strip('/') or 'index.html'
        if name not in self.previous:
            return super().do_GET()
        content = self.previous[name]
        self.send_response(200)
        self.send_header('Content-Type', self.guess_type(name) + '; charset=utf-8')
        self.send_header('Content-Length', str(len(content)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(content)
        self.served.add(name)

    def log_message(self, *args):
        pass


# 추천 편성의 실제 승패와 경험치를 가져온다. 마지막 턴은 게임 UI에서 진행한다.
entries = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { books, battles, simulate } from './tools/simulate.mjs';
import { officers } from './data/officers.js';
import { joinedRoster } from './src/battle/muster.js';
import { rosterOf } from './src/battle/growth.js';
import { checkBonus } from './src/battle/events.js';
const book = books.find(b=>b.id==='elcid');
const records={}, entries={};
let roster={};
const save=(step,battle=null)=>structuredClone({
  version:1,levelPlan:'separated',step,introduced:step,records,roster,battle,savedAt:Date.now()
});
for(const {id,battle} of battles(book)){
  roster=joinedRoster(battle,officers,roster);
  for(let i=0;i<10;i++){
    let last,west;
    const {state}=simulate(battle,roster,undefined,s=>{
      last=structuredClone(s);
      if(!west && s.route?.index===1)west=last;
    });
    if(id==='graus' && !i && state.result==='lose')entries.lost=save(id,last);
    if(state.result==='win'){
      if(id==='cuarte')entries.cuarte=save(id);
      if(id==='valencia'){
        entries.blockade=save(id);
        entries.blocked=save(id,west);
      }
      if(id==='murviedro')entries.final=save(id,last);
      records[id]={turns:state.turn,bonus:checkBonus(state,battle)};
    }
    roster={...roster,...rosterOf(state)};
    if(state.result==='win')break;
  }
}
console.log(JSON.stringify(entries));
"""]))
assert len(entries['final']['records']) == 25
key = 'yeoljeon-elcid'
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),
                                 args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  reduced_motion='reduce', service_workers='block')
    page = context.new_page()
    page.set_default_timeout(35000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    url = f'http://127.0.0.1:{server.server_port}/'
    loc = page.locator
    auto = loc('#actions').get_by_text('자동 전투', exact=True)
    skip, result = loc('#skip:visible'), loc('#result[open]')

    def click(label):
        page.get_by_text(label, exact=True).first.click()

    def read(slot=key):
        return page.evaluate('k => JSON.parse(localStorage.getItem(k))', slot)

    def capture(name):
        if path := os.getenv('STORY_SCREENSHOTS'):
            Path(path).mkdir(parents=True, exist_ok=True)
            page.wait_for_timeout(300)
            page.screenshot(path=Path(path)/(name+'.png'))

    def resize(width, height):
        page.set_viewport_size(dict(width=width, height=height))
        page.wait_for_function("()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'")
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')

    def load(state, slot=key):
        page.evaluate("""([slot,state])=>{
            localStorage.clear();
            localStorage.setItem('yeoljeon-battle-controls', JSON.stringify({manual:4,automatic:4}));
            localStorage.setItem(slot, JSON.stringify(state));
        }""", [slot, state])
        page.reload()
        click('이어서 하기')

    def deploy(guest=False):
        loc('#muster-suggest').click()
        if guest:
            loc('#muster-choose .selected .pick-officer').first.click()
            card = loc('#muster-guests .officer').filter(has_text='엘 시드')
            card.locator('.pick-officer').click()
            expect(card.locator('.pick-officer')).to_have_attribute('aria-pressed','true')
        loc('#muster-go').click()
        skip.or_(auto).first.wait_for()
        if skip.is_visible():
            skip.click()
        auto.wait_for()

    def finish():
        auto.click()
        while not result.is_visible():
            skip.or_(result).first.wait_for(timeout=120000)
            if skip.is_visible():
                skip.click()

    try:
        page.goto(url)
        click('열전 선택')
        loc('.catalog-tools input').fill('엘 시드')
        loc('.open-volume[data-id="elcid"]').click()
        click('시작하기')
        expect(loc('#chapter')).to_contain_text('검을 맡기는 손')
        capture('first')
        loc('#next').click()
        expect(loc('#choices button')).to_have_count(2)
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
            expect(loc('#choices button').last).to_be_in_viewport()
        capture('choices')
        loc('#choices button').last.click()
        expect(loc('#line')).to_contain_text('실이 썩었습니다')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('검을 찬 자가')
        for _ in range(4):
            loc('#next').click()
        loc('#inquiry-open').click()
        loc('#inquiry-options button').first.click()
        expect(loc('#inquiry-feedback')).to_contain_text('종군')
        page.go_back()
        expect(loc('#inquiry')).not_to_be_visible()
        skip.click()
        expect(loc('#muster-name')).to_contain_text('그라우스의 왕자')
        capture('muster')
        deploy()
        capture('graus')
        before = read()['battle']
        assert before['turn']==1
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert before==read()['battle']
        print('PASS search, first choice, inquiry, skip, deployment and reload')
        load(entries['lost'])
        finish()
        expect(loc('#again')).to_have_text('다시 하기')
        loc('#again').click()
        loc('#muster-go').wait_for()
        assert read()['roster'] != entries['lost']['roster'] and not read()['records']
        print('PASS defeat, experience and retry')
        load(entries['cuarte'])
        deploy()
        capture('cuarte')
        loc('#overview').click()
        expect(loc('#field-map')).to_be_visible()
        capture('field')
        page.go_back()
        click('턴 종료')
        click('턴 종료')
        loc('#next').wait_for(timeout=60000)
        expect(loc('#line')).to_contain_text('도시에서 군대를')
        for _ in range(6):
            if not loc('#next').is_visible():
                break
            loc('#next').click()
        loc('#report').click()
        report=loc('#field-report .phase-report')
        expect(report).to_contain_text('성문에서 멀어지는 기병')
        expect(report).to_contain_text('본영')
        capture('report')
        loc('#field-report form button').click()
        phase = read()['battle']
        assert phase['phase']['active']==['cavalry-1','cavalry-2']
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==phase
        print('PASS Cuarte turn 2, report and resumption')
        load(entries['blockade'])
        deploy()
        capture('blockade')
        assert read()['battle']['route']['index']==0
        load(entries['blocked'])
        auto.wait_for()
        blocked = read()['battle']
        assert blocked['route']['index']==1
        capture('west')
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==blocked
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('발렌시아')
        print('PASS blockade, reload and southern road')
        load(entries['final'])
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('무르비에드로')
        loc('#again').click()
        expect(loc('#chapter')).to_contain_text('전투 뒤')
        capture('after')
        skip.click()
        expect(loc('#chapter')).to_contain_text('마지막 서명')
        skip.click()
        expect(loc('#chapter')).to_contain_text('문을 나서는 사람들')
        capture('keys')
        skip.click()
        page.get_by_role('button', name='완독 해설').first.click()
        assert read()['step']=='end' and len(read()['records'])==26
        assert read('yeoljeon-mine')['officers']['elcid']=={'level':1,'exp':0}
        card=loc('.life-record[open]')
        for title in ['생애 연표','인물 관계','평가와 근거']:
            card.get_by_role('button',name=title).click()
            expect(card.locator('section')).to_have_attribute('aria-label',title)
        assert card.locator('a').count()>=7
        capture('review')
        page.go_back()
        print('PASS final battle, ending, recruitment and life record')
        completed = read()
        old_key='yeoljeon-yanggyu'
        first = dict(version=1,step='heunghwa',introduced='heunghwa',battle=None,records={},roster={},savedAt=1)
        page.evaluate('([slot,state])=>localStorage.setItem(slot, JSON.stringify(state))', [old_key,first])
        page.reload()
        click('이어서 하기')
        deploy(guest=True)
        abroad = read(old_key)['battle']
        assert [u['level'] for u in abroad['units'] if u.get('officer')=='elcid']==[1]
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert abroad==read(old_key)['battle'] and completed==read()
        print('PASS El Cid as guest in book 219 and independent saves')
        # 이전 공개판의 실제 전투 저장을 같은 브라우저에서 다시 연다.
        old = '5c88c70c57278d14fd6eb50b6a96a72159bda5f1'
        def asset(name):
            return subprocess.check_output(['git','show',old+':'+name])
        Handler.previous={name:asset(name) for name in ('index.html','game.js')}
        load(first,old_key)
        deploy()
        previous=read(old_key)['battle']
        assert previous and previous['turn']==1
        assert Handler.served == {'index.html','game.js'}
        Handler.previous = {}
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert previous==read(old_key)['battle']
        assert not errors,errors
        print('PASS pre-update save, book 219')

        page.goto(url)
        click('열전 선택')
        loc('.catalog-tools input').fill('발렌시아 재포위와 함락')
        loc('.search-events').click()
        cards=loc('.event-card')
        expect(cards).to_have_count(1)
        expect(cards.first).to_contain_text('엘 시드')
        expect(cards.first).to_contain_text('1094년')
        expect(cards.first.locator('canvas[role="img"]')).to_be_visible()
        expect(cards.first.locator('.event-actions button').last).to_be_disabled()
        capture('map')
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
        for term,label in [('Cuarte','쿠아르테'),('알메나르 구원','1082년'),('알메나라 포위','1097년')]:
            loc('.event-tools input').fill(term)
            expect(cards).to_have_count(1)
            expect(cards.first).to_contain_text(label)
        assert previous==read(old_key)['battle']
        assert not errors,errors
        print('PASS event map, locked review, battle aliases and unchanged save')
    finally:
        if errors:
            print(errors)
        capture('lastScreen')
        browser.close()
        server.shutdown()
