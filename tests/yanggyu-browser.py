"""219편. 격리된 로컬 서버에서 새 게임·재도전·전황·결말과 구판 저장을 점검한다."""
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
import { moveUnit, wait } from './src/battle/actions.js';
const book = books.find(b=>b.id==='yanggyu');
const records={}, entries={};
let roster={};
const save=(step,battle=null)=>structuredClone({
  version:1,levelPlan:'separated',step,introduced:step,records,roster,battle,savedAt:Date.now()
});
for(const {id,battle} of battles(book)){
  roster=joinedRoster(battle,officers,roster);
  for(let i=0;i<10;i++){
    let last,carried;
    const {state}=simulate(battle,roster,undefined,s=>{
      last=structuredClone(s);
      if(!carried && s.route?.index===1 && s.pickups[0].taken)carried=last;
    });
    if(id==='heunghwa' && !i && state.result==='lose')entries.lost=save(id,last);
    if(state.result==='win'){
      if(id==='gwakju')entries.gwakju=save(id);
      if(id==='murodae'){
        entries.rescue=save(id);
        entries.rescued=save(id,carried);
      }
      if(id==='isu'){
        // 별도 진행으로 첫 턴에 양규가 직접 포로를 구하고, 나머지는 자동 지휘한다.
        let team=roster;
        for(let n=0;n<10;n++){
          let lastAction;
          const run=simulate(battle,team,undefined,s=>{lastAction=structuredClone(s)},40,{
            turn(s){
              if(s.turn===1){
                moveUnit(s,'yanggyu',4,4);
                wait(s,'yanggyu');
              }
            }
          });
          if(run.state.result==='win'){
            entries.isu={...save(id,lastAction),roster:team};
            break;
          }
          team={...team,...rosterOf(run.state)};
        }
      }
      if(id==='aejeon')entries.final=save(id,last);
      records[id]={turns:state.turn,bonus:checkBonus(state,battle)};
    }
    roster={...roster,...rosterOf(state)};
    if(state.result==='win')break;
  }
}
console.log(JSON.stringify(entries));
"""]))
assert len(entries['final']['records']) == 5
key = 'yeoljeon-yanggyu'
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
            card = loc('#muster-guests .officer').filter(has_text='양규')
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
        loc('.catalog-tools input').fill('양규')
        loc('.open-volume[data-id="yanggyu"]').click()
        click('시작하기')
        expect(loc('#chapter')).to_contain_text('종이로 싼 화살')
        capture('first')
        loc('#next').click()
        expect(loc('#choices button')).to_have_count(2)
        for w,h in [(320,568),(844,390),(1280,800),(390,844)]:
            resize(w,h)
            expect(loc('#choices button').last).to_be_in_viewport()
        capture('choices')
        loc('#choices button').last.click()
        expect(loc('#line')).to_contain_text('어디서 온')
        loc('#next').click()
        expect(loc('#line')).to_contain_text('제 이름을 말하면')
        for _ in range(4):
            loc('#next').click()
        loc('#inquiry-open').click()
        loc('#inquiry-options button').first.click()
        expect(loc('#inquiry-feedback')).to_contain_text('비단옷')
        page.go_back()
        expect(loc('#inquiry')).not_to_be_visible()
        skip.click()
        expect(loc('#chapter')).to_contain_text('성문 밖')
        skip.click()
        expect(loc('#muster-name')).to_contain_text('흥화진의 두 문')
        capture('muster')
        deploy()
        capture('heunghwa')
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
        load(entries['gwakju'])
        deploy()
        loc('#overview').click()
        expect(loc('#field-map')).to_be_visible()
        capture('field')
        page.go_back()
        click('턴 종료')
        click('턴 종료')
        loc('#next').wait_for(timeout=60000)
        expect(loc('#line')).to_contain_text('밤중에')
        for _ in range(6):
            if not loc('#next').is_visible():
                break
            loc('#next').click()
        loc('#report').click()
        report=loc('#field-report .phase-report')
        expect(report).to_contain_text('어둠 속의 곽주')
        expect(report).to_contain_text('궁병')
        capture('report')
        loc('#field-report form button').click()
        phase = read()['battle']
        assert phase['phase']['active']==['archer-1','archer-2']
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==phase
        print('PASS Gwakju turn 2, report and resumption')
        load(entries['rescue'])
        deploy()
        capture('rescue')
        assert read()['battle']['route']['index']==0
        load(entries['rescued'])
        auto.wait_for()
        rescued = read()['battle']
        assert rescued['route']['index']==1 and rescued['pickups'][0]['taken']
        capture('escort')
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert read()['battle']==rescued
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('무로대')
        print('PASS rescue, reload and escort to the western clearing')
        load(entries['isu'])
        auto.wait_for()
        assert read()['battle']['pickups'][0]['taken']
        finish()
        expect(result).to_contain_text('도전 ‘양규가 물가의 포로 구출’ 달성')
        capture('isu')
        print('PASS Isu rescue challenge, saved progress and result')
        load(entries['final'])
        finish()
        expect(result.locator('h2')).to_have_text('작전 성공')
        expect(result.locator('.result-history')).to_contain_text('김숙흥')
        loc('#again').click()
        expect(loc('#chapter')).to_contain_text('전투 뒤')
        capture('empty')
        skip.click()
        expect(loc('#chapter')).to_contain_text('반쯤 건넌 뒤')
        skip.click()
        expect(loc('#chapter')).to_contain_text('곡식을 받을 사람')
        skip.click()
        expect(loc('#chapter')).to_contain_text('두루마리의 첫 줄')
        capture('scroll')
        skip.click()
        page.get_by_role('button', name='완독 해설').first.click()
        assert read()['step']=='end' and len(read()['records'])==6
        assert read('yeoljeon-mine')['officers']['yanggyu']=={'level':1,'exp':0}
        card=loc('.life-record[open]')
        for title in ['생애 연표','인물 관계','평가와 근거']:
            card.get_by_role('button',name=title).click()
            expect(card.locator('section')).to_have_attribute('aria-label',title)
        assert card.locator('a').count()>=7
        capture('review')
        page.go_back()
        print('PASS final battle, ending, recruitment and life record')
        completed = read()
        old_key='yeoljeon-yaqub'
        first = dict(version=1,step='bost',introduced='bost',battle=None,records={},roster={},savedAt=1)
        page.evaluate('([slot,state])=>localStorage.setItem(slot, JSON.stringify(state))', [old_key,first])
        page.reload()
        click('이어서 하기')
        deploy(guest=True)
        abroad = read(old_key)['battle']
        assert [u['level'] for u in abroad['units'] if u.get('officer')=='yanggyu']==[1]
        page.reload()
        click('이어서 하기')
        auto.wait_for()
        assert abroad==read(old_key)['battle'] and completed==read()
        print('PASS Yang Gyu as guest in book 218 and independent saves')
        # 이전 공개판의 실제 전투 저장을 같은 브라우저에서 다시 연다.
        old = 'ca6e2668d4e0f1a97f6986a5053bcdd4205dda09'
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
        print('PASS pre-update save, book 218')
    finally:
        if errors:
            print(errors)
        capture('lastScreen')
        browser.close()
        server.shutdown()
