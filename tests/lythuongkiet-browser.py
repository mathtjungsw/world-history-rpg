"""235편. 격리된 로컬 서버에서 새 게임·재도전·전황·결말과 구판 저장을 점검한다."""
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
const book = books.find(b=>b.id==='lythuongkiet');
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
    if(id==='tuMao' && !i && state.result==='lose')entries.lost=save(id,last);
    if(state.result==='win'){
      if(['yong','nhu','champa'].includes(id))entries[id]=save(id);
      if(id==='yong')entries.crossed=save(id,linked);
      if(id==='champa')entries.final=save(id,last);
      records[id]={turns:state.turn,bonus:checkBonus(state,battle)};
      if(id==='nhu')entries.shrine=save('shrine');
    }
    roster={...roster,...rosterOf(state)};
    if(state.result==='win')break;
  }
}
console.log(JSON.stringify(entries));
"""]))
assert len(entries['final']['records']) == 8
key = 'yeoljeon-lythuongkiet'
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
            card = loc('#muster-guests .officer').filter(has_text='리트엉끼엣')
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
        click('지도보기')
        loc('.world button[data-id="southeast"]').click()
        pin=loc('.world button[data-id="lythuongkiet"]')
        expect(pin).to_have_text('리트엉끼엣')
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
            expect(pin).to_be_visible()
        capture('region')
        pin.click()
        expect(loc('body')).to_contain_text('대월 리 왕조')
        expect(loc('body')).to_contain_text('탕롱에서 참파와 북송의 옹주까지')
        expect(loc('body')).to_contain_text('전투 0 / 9')
        page.goto(url)
        click('열전 선택')
        print('PASS Thang Long on the Southeast Asia map')
        loc('.catalog-tools input').fill('리트엉끼엣')
        volume=loc('.open-volume[data-id="lythuongkiet"]')
        expect(volume).to_contain_text('대월의 방패')
        volume.click()
        click('시작하기')
        expect(loc('#chapter')).to_contain_text('세 번째 매듭')
        expect(loc('body')).to_contain_text('1031년')
        expect(loc('body')).not_to_contain_text('게임상 가정')
        capture('first')
        expect(loc('body')).to_contain_text('리트엉끼엣')
        for _ in range(4):
            loc('#next').click()
        expect(loc('#choices button')).to_have_count(2)
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
            expect(loc('#choices button').last).to_be_in_viewport()
        expect(loc('body')).to_contain_text('저편에요')
        capture('choices')
        loc('#choices button').last.click()
        expect(loc('#line')).to_contain_text('끝을 길게')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('잘 띄겠')
        loc('#next').click()
        loc('#next').click()
        loc('#inquiry-open').click()
        loc('#inquiry-options button').filter(has_text='아버지를 일찍').click()
        expect(loc('#inquiry-feedback')).to_contain_text('1031년')
        page.go_back()
        expect(loc('#inquiry')).not_to_be_visible()
        skip.click()
        for label in ['문을 지키는 귀','나루의 두 장부','앞배의 등불']:
            expect(loc('#chapter')).to_contain_text(label)
            skip.click()
        expect(loc('#muster-name')).to_contain_text('뚜마오강 도하전')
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
        load(entries['yong'])
        resize(320,568)
        expect(loc('#muster-name')).to_contain_text('옹주성 공방전')
        expect(loc('body')).to_contain_text('리트엉끼엣')
        capture('reserves')
        resize(390,844)
        deploy()
        assert read()['battle']['route']['index']==0
        loc('#zoom-out').click()
        capture('ambush')
        click('턴 종료')
        click('턴 종료')
        loc('#next').wait_for(timeout=60000)
        expect(loc('#line')).to_contain_text('월사략')
        for _ in range(6):
            if not loc('#next').is_visible():
                break
            loc('#next').click()
        assert set(read()['battle']['phase']['active'])=={'archer-1','archer-2'}
        load(entries['yong'])
        deploy()
        assert next(u for u in read()['battle']['units'] if u['officer']=='lythuongkiet')['type']=='infantry'
        loc('#zoom-out').click()
        capture('yong')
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
        expect(report).to_contain_text('사다리 위로 떨어진 불')
        expect(report).to_contain_text('궁병')
        capture('report')
        loc('#field-report form button').click()
        phase = read()['battle']
        assert set(phase['phase']['active'])=={'archer-1','archer-2'}
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==phase
        print('PASS Yongzhou report, changed orders and resumption')
        load(entries['nhu'])
        expect(loc('#muster-name')).to_contain_text('여월강 방어전')
        expect(loc('#muster')).to_contain_text('나루지기 뚜')
        deploy()
        assert {u.get('officer') for u in read()['battle']['units']} >= {'lythuongkiet','guoLT'}
        loc('#zoom-out').click()
        capture('river')
        load(entries['shrine'])
        expect(loc('#chapter')).to_contain_text('사당 쪽에서 들린 소리')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('남녘 나라')
        expect(loc('body')).to_contain_text('전승')
        capture('poem')
        load(entries['champa'])
        expect(loc('#muster-name')).to_contain_text('세 고을 회복전')
        deploy()
        final_battle=read()['battle']
        assert {u.get('officer') for u in final_battle['units']} >= {'lythuongkiet','cheLT'}
        assert next(u for u in final_battle['units'] if u['officer']=='lythuongkiet')['level']>=30
        print('PASS river defense, tradition and return to Champa')
        load(entries['final'])
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('체마나')
        loc('#again').click()
        expect(loc('#chapter')).to_contain_text('전투 뒤')
        capture('after')
        skip.click()
        expect(loc('#chapter')).to_contain_text('줄을 넘겨줄 때')
        capture('ending')
        skip.click()
        page.get_by_role('button', name='완독 해설').first.click()
        assert read()['step']=='end' and len(read()['records'])==9
        assert read('yeoljeon-mine')['officers']['lythuongkiet']=={'level':1,'exp':0}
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
        assert [u['level'] for u in abroad['units'] if u.get('officer')=='lythuongkiet']==[1]
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert abroad==read(old_key)['battle'] and completed==read()
        print('PASS Ly Thuong Kiet as guest in book 219 and independent saves')
        # 이전 공개판의 실제 전투 저장을 같은 브라우저에서 다시 연다.
        old = 'aa790d2517cbc0183edfa1b9ec872ee7f7f970e0'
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
        loc('.catalog-tools input').fill('곤륜관 구원군 차단전')
        loc('.search-events').click()
        cards=loc('.event-card')
        expect(cards).to_have_count(1)
        expect(cards.first).to_contain_text('리트엉끼엣')
        expect(cards.first).to_contain_text('1076년')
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
