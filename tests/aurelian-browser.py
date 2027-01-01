"""231편. 격리된 로컬 서버에서 새 게임·재도전·전황·결말과 구판 저장을 점검한다."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
import shutil
from urllib.parse import unquote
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
const book = books.find(b=>b.id==='aurelian');
const records={}, entries={};
let roster={};
const save=(step,battle=null)=>structuredClone({
  version:1,levelPlan:'separated',step,introduced:step,records,roster,battle,savedAt:Date.now()
});
for(const {id,battle} of battles(book)){
  roster=joinedRoster(battle,officers,roster);
  for(let i=0;i<10;i++){
    let last,linked;
    const {state}=simulate(battle,roster,undefined,s=>{
      last=structuredClone(s);
      if(!linked && s.route?.index===1)linked=last;
    });
    if(id==='lake' && !i && state.result==='lose')entries.lost=save(id,last);
    if(state.result==='win'){
      if(['placentia','immae','emesa','chalons'].includes(id))entries[id]=save(id);
      if(id==='immae')entries.crossed=save(id,linked);
      if(id==='chalons')entries.final=save(id,last);
      records[id]={turns:state.turn,bonus:checkBonus(state,battle)};
      if(id==='palmyra')entries.boat=save('boat');
    }
    roster={...roster,...rosterOf(state)};
    if(state.result==='win')break;
  }
}
console.log(JSON.stringify(entries));
"""]))
assert len(entries['final']['records']) == 17
key = 'yeoljeon-aurelian'
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),
                                 args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  reduced_motion='reduce', service_workers='block')
    page = context.new_page()
    page.set_default_timeout(35000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)) if str(error) not in errors else None)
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
            assert not errors,errors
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
            card = loc('#muster-guests .officer').filter(has_text='아우렐리아누스')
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
        loc('.catalog-tools input').fill('아우렐리아누스')
        loc('.open-volume[data-id="aurelian"]').click()
        click('시작하기')
        expect(loc('#chapter')).to_contain_text('대답 없는 이름')
        expect(loc('body')).to_contain_text('268년')
        capture('first')
        expect(loc('body')).to_contain_text('아우렐리아누스')
        for _ in range(2):
            loc('#next').click()
        expect(loc('#choices button')).to_have_count(2)
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
            expect(loc('#choices button').last).to_be_in_viewport()
        expect(loc('body')).to_contain_text('이름이 뭔가')
        capture('choices')
        loc('#choices button').last.click()
        expect(loc('#line')).to_contain_text('귀가 찢어진')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('꼴을 먹이는')
        loc('#next').click()
        loc('#next').click()
        loc('#next').click()
        loc('#next').click()
        loc('#inquiry-open').click()
        loc('#inquiry-options button').filter(has_text='포위군을 지휘하던').click()
        expect(loc('#inquiry-feedback')).to_contain_text('갈리에누스')
        page.go_back()
        expect(loc('#inquiry')).not_to_be_visible()
        for _ in range(2):
            skip.click()
        expect(loc('#muster-name')).to_contain_text('베나쿠스 호수 전투')
        capture('muster')
        deploy()
        capture('firstBattle')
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
        load(entries['placentia'])
        resize(320,568)
        expect(loc('#muster-name')).to_contain_text('플라켄티아 매복전')
        expect(loc('body')).to_contain_text('루키우스')
        capture('reserves')
        resize(390,844)
        deploy()
        assert read()['battle']['route']['index']==0
        loc('#zoom-out').click()
        capture('retreat')
        load(entries['immae'])
        deploy()
        assert next(u for u in read()['battle']['units'] if u['officer']=='aurelian')['type']=='cavalry'
        loc('#zoom-out').click()
        capture('immae')
        loc('#overview').click()
        expect(loc('#field-map')).to_be_visible()
        capture('field')
        page.go_back()
        click('턴 종료')
        click('턴 종료')
        loc('#next').wait_for(timeout=60000)
        expect(loc('#line')).to_contain_text('팔미라 기병이')
        for _ in range(6):
            if not loc('#next').is_visible():
                break
            loc('#next').click()
        loc('#report').click()
        report=loc('#field-report .phase-report')
        expect(report).to_contain_text('달아오른 갑주')
        expect(report).to_contain_text('기병')
        capture('report')
        loc('#field-report form button').click()
        phase = read()['battle']
        assert set(phase['phase']['active'])=={'cavalry-1','cavalry-2'}
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==phase
        print('PASS Immae report, confusion and resumption')
        load(entries['crossed'])
        auto.wait_for()
        crossing=read()['battle']
        assert crossing['route']['index']==1
        capture('crossed')
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==crossing
        print('PASS saved two-stage retreat and counterattack')
        load(entries['emesa'])
        expect(loc('#muster-name')).to_contain_text('에메사 전투')
        expect(loc('#muster')).to_contain_text('요나')
        capture('emesa')
        deploy()
        assert {u.get('officer') for u in read()['battle']['units']} >= {'clubAU','zabdas'}
        load(entries['boat'])
        expect(loc('#chapter')).to_contain_text('강을 건너던 여왕')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('다시 군대를')
        expect(loc('#voice')).to_have_text('현장 · 팔미라의 제노비아')
        capture('queen')
        loc('#voice').click()
        note=loc('#story-log')
        expect(note).to_contain_text('제노비아')
        assert unquote(note.locator('a').get_attribute('href')).endswith('/biography/Zenobia')
        note.get_by_text('닫기',exact=True).click()
        load(entries['chalons'])
        expect(loc('#muster-name')).to_contain_text('샬롱 전투')
        deploy()
        final_battle=read()['battle']
        assert next(u for u in final_battle['units'] if u['officer']=='aurelian')['level']>=30
        loc('#zoom-out').click()
        capture('chalons')
        print('PASS club infantry, Zenobia, skill level and Chalons')
        load(entries['final'])
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('테트리쿠스')
        loc('#again').click()
        expect(loc('#chapter')).to_contain_text('전투 뒤')
        capture('after')
        skip.click()
        expect(loc('#chapter')).to_contain_text('세계를 되찾은 황제')
        for _ in range(4):
            skip.click()
        expect(loc('#chapter')).to_contain_text('다시 불러 보아라')
        capture('ending')
        skip.click()
        page.get_by_role('button', name='완독 해설').first.click()
        assert read()['step']=='end' and len(read()['records'])==18
        assert read('yeoljeon-mine')['officers']['aurelian']=={'level':1,'exp':0}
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
        assert [u['level'] for u in abroad['units'] if u.get('officer')=='aurelian']==[1]
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert abroad==read(old_key)['battle'] and completed==read()
        print('PASS Aurelian as guest in book 219 and independent saves')
        # 이전 공개판의 실제 전투 저장을 같은 브라우저에서 다시 연다.
        old = '58f0eefdca6a7b213f0b484659963b8200ad31ca'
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
        loc('.catalog-tools input').fill('임마이 전투')
        loc('.search-events').click()
        cards=loc('.event-card')
        expect(cards).to_have_count(1)
        expect(cards.first).to_contain_text('아우렐리아누스')
        expect(cards.first).to_contain_text('272년')
        expect(cards.first.locator('.event-actions button').last).to_be_disabled()
        capture('map')
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
        assert previous==read(old_key)['battle']
        assert not errors,errors
        print('PASS event search, locked review and unchanged save')
    except Exception:
        if not errors:
            capture('failure')
        print(loc('body').inner_text()[-550:])
        raise
    finally:
        if errors:
            print(errors)
        browser.close()
        server.shutdown()
