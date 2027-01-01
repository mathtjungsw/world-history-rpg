"""230편. 격리된 로컬 서버에서 새 게임·재도전·전황·결말과 구판 저장을 점검한다."""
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
const book = books.find(b=>b.id==='koxinga');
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
    if(id==='first' && !i && state.result==='lose')entries.lost=save(id,last);
    if(state.result==='win'){
      if(['tongan','xiamen','mud','nanjing','haimen','zhen','zeelandia'].includes(id))entries[id]=save(id);
      if(id==='haimen')entries.crossed=save(id,linked);
      if(id==='zeelandia')entries.final=save(id,last);
      records[id]={turns:state.turn,bonus:checkBonus(state,battle)};
      if(id==='chikan')entries.shop=save('shop');
    }
    roster={...roster,...rosterOf(state)};
    if(state.result==='win')break;
  }
}
console.log(JSON.stringify(entries));
"""]))
assert len(entries['final']['records']) == 37
key = 'yeoljeon-koxinga'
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
            card = loc('#muster-guests .officer').filter(has_text='정성공')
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
        loc('.catalog-tools input').fill('정성공')
        loc('.open-volume[data-id="koxinga"]').click()
        click('시작하기')
        expect(loc('#chapter')).to_contain_text('반쪽짜리 배표')
        expect(loc('body')).to_contain_text('1631년')
        capture('first')
        expect(loc('body')).to_contain_text('정성공')
        for _ in range(3):
            loc('#next').click()
        expect(loc('#choices button')).to_have_count(2)
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
            expect(loc('#choices button').last).to_be_in_viewport()
        expect(loc('body')).to_contain_text('정삼')
        capture('choices')
        loc('#choices button').last.click()
        expect(loc('#line')).to_contain_text('내가. 네가')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('이빨 빠진')
        loc('#next').click()
        loc('#next').click()
        loc('#inquiry-open').click()
        loc('#inquiry-options button').filter(has_text='히라도에서 푸젠으로').click()
        expect(loc('#inquiry-feedback')).to_contain_text('일본에서 어머니')
        page.go_back()
        expect(loc('#inquiry')).not_to_be_visible()
        for _ in range(5):
            skip.click()
        expect(loc('#muster-name')).to_contain_text('첫 하이청 공격')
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
        load(entries['tongan'])
        resize(320,568)
        expect(loc('#muster-name')).to_contain_text('퉁안 성 밖의 싸움')
        expect(loc('body')).to_contain_text('감휘')
        capture('tongan')
        resize(390,844)
        deploy()
        assert any(u.get('officer')=='ganKX' for u in read()['battle']['units'])
        assert next(u for u in read()['battle']['units'] if u['officer']=='koxinga')['type']=='cannon'
        loc('#zoom-out').click()
        capture('forest')
        load(entries['zhen'])
        deploy()
        loc('#zoom-out').click()
        capture('zhen')
        loc('#overview').click()
        expect(loc('#field-map')).to_be_visible()
        capture('field')
        page.go_back()
        click('턴 종료')
        click('턴 종료')
        loc('#next').wait_for(timeout=60000)
        expect(loc('#line')).to_contain_text('큰비에 청군')
        for _ in range(6):
            if not loc('#next').is_visible():
                break
            loc('#next').click()
        loc('#report').click()
        report=loc('#field-report .phase-report')
        expect(report).to_contain_text('빗물에 패인 말발굽')
        expect(report).to_contain_text('기병')
        capture('report')
        loc('#field-report form button').click()
        phase = read()['battle']
        assert set(phase['phase']['active'])=={'cavalry-1','cavalry-2'}
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==phase
        print('PASS Zhenjiang report, confusion and resumption')
        load(entries['mud'])
        deploy()
        capture('mud')
        assert any(u.get('officer')=='stockKX' for u in read()['battle']['units'])
        load(entries['nanjing'])
        deploy()
        loc('#zoom-out').click()
        capture('nanjing')
        assert read()['battle']['route']['index']==0
        load(entries['haimen'])
        deploy()
        loc('#zoom-out').click()
        capture('haimen')
        load(entries['crossed'])
        auto.wait_for()
        crossing=read()['battle']
        assert crossing['route']['index']==1
        capture('crossed')
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==crossing
        print('PASS allied commander, retreat and saved crossing')
        load(entries['xiamen'])
        deploy()
        fleet = read()['battle']
        flagship = next(u for u in fleet['units'] if u['officer']=='koxinga')
        assert flagship['afloat'] and flagship['type']=='nuseon' and flagship['level']>=30
        loc('#zoom-out').click()
        capture('xiamen')
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==fleet
        print('PASS Xiamen flagship, level and naval save')
        load(entries['shop'])
        expect(loc('#chapter')).to_contain_text('가게 문에 쓴 수량')
        for _ in range(2):
            loc('#next').click()
        expect(loc('#line')).to_contain_text('손님들 이름')
        expect(loc('#voice')).to_have_text('현장 · 군량을 맡은 양영')
        capture('shop')
        loc('#voice').click()
        note=loc('#story-log')
        expect(note).to_contain_text('양영')
        assert unquote(note.locator('a').get_attribute('href')).endswith('#十五年_辛丑')
        note.get_by_text('닫기',exact=True).click()
        expect(loc('#line')).to_contain_text('손님들 이름')
        load(entries['zeelandia'])
        expect(loc('#muster-name')).to_contain_text('젤란디아 요새 포위전')
        deploy()
        loc('#zoom-out').click()
        capture('bastion')
        assert any(u.get('officer')=='gunnerKX' for u in read()['battle']['units'])
        load(entries['final'])
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('항복 협상')
        loc('#again').click()
        expect(loc('#chapter')).to_contain_text('전투 뒤')
        capture('after')
        skip.click()
        expect(loc('#chapter')).to_contain_text('가져가도 좋은 것들')
        skip.click()
        expect(loc('#chapter')).to_contain_text('맞닿은 두 쪽')
        capture('ending')
        skip.click()
        page.get_by_role('button', name='완독 해설').first.click()
        assert read()['step']=='end' and len(read()['records'])==38
        assert read('yeoljeon-mine')['officers']['koxinga']=={'level':1,'exp':0}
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
        assert [u['level'] for u in abroad['units'] if u.get('officer')=='koxinga']==[1]
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert abroad==read(old_key)['battle'] and completed==read()
        print('PASS Koxinga as guest in book 219 and independent saves')
        # 이전 공개판의 실제 전투 저장을 같은 브라우저에서 다시 연다.
        old = '27c7dd87c7a35aa4f1fccb6497122d6c124e18e6'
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
        loc('.catalog-tools input').fill('샤먼 해전')
        loc('.search-events').click()
        cards=loc('.event-card')
        expect(cards).to_have_count(1)
        expect(cards.first).to_contain_text('정성공')
        expect(cards.first).to_contain_text('1660년')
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
