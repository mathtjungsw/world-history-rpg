"""234편. 격리된 로컬 서버에서 새 게임·재도전·전황·결말과 구판 저장을 점검한다."""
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
const book = books.find(b=>b.id==='philip');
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
    if(id==='argaeus' && !i && state.result==='lose')entries.lost=save(id,last);
    if(state.result==='win'){
      if(['rocks','perinthus','chaeroneia'].includes(id))entries[id]=save(id);
      if(id==='rocks')entries.crossed=save(id,linked);
      if(id==='chaeroneia')entries.final=save(id,last);
      records[id]={turns:state.turn,bonus:checkBonus(state,battle)};
      if(id==='byzantium')entries.seal=save('seal');
    }
    roster={...roster,...rosterOf(state)};
    if(state.result==='win')break;
  }
}
console.log(JSON.stringify(entries));
"""]))
assert len(entries['final']['records']) == 26
key = 'yeoljeon-philip'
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
            card = loc('#muster-guests .officer').filter(has_text='필리포스 2세')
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
        loc('.catalog-tools input').fill('필리포스 2세')
        loc('.open-volume[data-id="philip"]').click()
        click('시작하기')
        expect(loc('#chapter')).to_contain_text('닫히지 않는 틈')
        expect(loc('body')).to_contain_text('368년')
        expect(loc('body')).not_to_contain_text('게임상 가정')
        capture('first')
        expect(loc('body')).to_contain_text('필리포스 2세')
        for _ in range(3):
            loc('#next').click()
        expect(loc('#choices button')).to_have_count(2)
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
            expect(loc('#choices button').last).to_be_in_viewport()
        expect(loc('body')).to_contain_text('뭘 그렇게')
        capture('choices')
        loc('#choices button').last.click()
        expect(loc('#line')).to_contain_text('한쪽에 아무도')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('아무나 세울')
        loc('#next').click()
        loc('#next').click()
        loc('#inquiry-open').click()
        loc('#inquiry-options button').filter(has_text='인질로 지냈다는').click()
        expect(loc('#inquiry-feedback')).to_contain_text('파메네스')
        page.go_back()
        expect(loc('#inquiry')).not_to_be_visible()
        skip.click()
        for label in ['형의 방패','발꿈치 하나']:
            expect(loc('#chapter')).to_contain_text(label)
            skip.click()
        expect(loc('#muster-name')).to_contain_text('메토네 귀로 차단전')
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
        load(entries['rocks'])
        resize(320,568)
        expect(loc('#muster-name')).to_contain_text('오노마르코스와의 두 번째 전투')
        expect(loc('body')).to_contain_text('필리포스 2세')
        capture('reserves')
        resize(390,844)
        deploy()
        assert read()['battle']['route']['index']==0
        loc('#zoom-out').click()
        capture('ambush')
        click('턴 종료')
        click('턴 종료')
        loc('#next').wait_for(timeout=60000)
        expect(loc('#line')).to_contain_text('폴리아이노스')
        for _ in range(6):
            if not loc('#next').is_visible():
                break
            loc('#next').click()
        assert set(read()['battle']['phase']['active'])=={'archer-1','archer-2'}
        load(entries['rocks'])
        deploy()
        assert next(u for u in read()['battle']['units'] if u['officer']=='philip')['type']=='spear'
        loc('#zoom-out').click()
        capture('rocks')
        loc('#overview').click()
        expect(loc('#field-map')).to_be_visible()
        capture('field')
        page.go_back()
        load(entries['crossed'])
        auto.wait_for()
        crossing=read()['battle']
        assert crossing['route']['index']==1
        capture('crossed')
        loc('#report').click()
        report=loc('#field-report .phase-report')
        expect(report).to_contain_text('산등성이 위의 돌')
        expect(report).to_contain_text('궁병')
        capture('report')
        loc('#field-report form button').click()
        phase = read()['battle']
        assert set(phase['phase']['active'])=={'archer-1','archer-2'}
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==phase
        print('PASS Onomarchus report, changed orders and resumption')
        load(entries['perinthus'])
        expect(loc('#muster-name')).to_contain_text('페린토스 공성전')
        expect(loc('#muster')).to_contain_text('필리포스 2세')
        capture('perinthus')
        deploy()
        assert {u.get('officer') for u in read()['battle']['units']} >= {'philip','perPH'}
        load(entries['seal'])
        expect(loc('#chapter')).to_contain_text('아들의 인장')
        loc('#next').click()
        loc('#next').click()
        expect(loc('#line')).to_contain_text('마이도이')
        expect(loc('#voice')).to_have_text('편지 · 알렉산드로스')
        capture('seal')
        loc('#voice').click()
        note=loc('#story-log')
        expect(note).to_contain_text('섭정')
        assert unquote(note.locator('a').get_attribute('href')).endswith('/Plutarch/alexandr.html')
        note.get_by_text('닫기',exact=True).click()
        load(entries['chaeroneia'])
        expect(loc('#muster-name')).to_contain_text('카이로네이아 전투')
        deploy()
        final_battle=read()['battle']
        assert {u.get('officer') for u in final_battle['units']} >= {'alexander','theagenes','stratPH'}
        assert next(u for u in final_battle['units'] if u['officer']=='philip')['level']>=30
        loc('#zoom-out').click()
        capture('chaeroneia')
        print('PASS siege, letter and both wings')
        load(entries['final'])
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('알렉산드로스')
        loc('#again').click()
        expect(loc('#chapter')).to_contain_text('전투 뒤')
        capture('after')
        skip.click()
        expect(loc('#chapter')).to_contain_text('승자에게 건넨 말')
        for label in ['맹약에 남은 자리','엎질러진 잔','집으로 돌아가는 길','바다 건너 보낸 창','한 걸음씩 물러서라']:
            skip.click()
            expect(loc('#chapter')).to_contain_text(label)
        capture('ending')
        skip.click()
        page.get_by_role('button', name='완독 해설').first.click()
        assert read()['step']=='end' and len(read()['records'])==27
        assert read('yeoljeon-mine')['officers']['philip']=={'level':1,'exp':0}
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
        assert [u['level'] for u in abroad['units'] if u.get('officer')=='philip']==[1]
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert abroad==read(old_key)['battle'] and completed==read()
        print('PASS Philip II as guest in book 219 and independent saves')
        # 이전 공개판의 실제 전투 저장을 같은 브라우저에서 다시 연다.
        old = '2ee2112c3bb484158b0e1bb59c68ea1cee096726'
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
        loc('.catalog-tools input').fill('크로코스 평원 전투')
        loc('.search-events').click()
        cards=loc('.event-card')
        expect(cards).to_have_count(1)
        expect(cards.first).to_contain_text('필리포스 2세')
        expect(cards.first).to_contain_text('352년')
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
