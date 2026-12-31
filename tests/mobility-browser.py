"""B4 전후 저장을 독립 Chrome 프로필에서 열고 지도·통행 표시·전투 재개를 확인한다."""
import json
import os
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, source, outputfile):
        # 다음 저장으로 넘어갈 때 Chrome이 이전 페이지의 파일 요청을 취소할 수 있다.
        try:
            super().copyfile(source, outputfile)
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
            pass


fixtures = json.loads(subprocess.check_output(['node', '--input-type=module','-e', """
import { books, battles, simulate } from './tools/simulate.mjs';
import { officers } from './data/officers.js';
import { createBattle } from './src/battle/state.js';
import { rosterOf } from './src/battle/growth.js';
import { joinedRoster } from './src/battle/muster.js';
const fixtures=[];
for(const [id,key,x,y] of [['ghorid','karasu',3,4],['licunxu','zhenzhou',7,4]]){
  const step=battles(books.find(b=>b.id===id)).find(s=>s.id===key);
  for(const previous of [true,false]){
    const data=previous?step.battle.priorField:step.battle;
    const roster=joinedRoster(data,officers,{});
    const battle=createBattle(data,officers,roster);
    const save={version:1,levelPlan:'separated',step:key,introduced:key,records:{},roster,battle,savedAt:Date.now()};
    const fixture={key:'yeoljeon-'+id,x,y,title:data.title,previous,save};
    if(previous && key==='karasu'){
      let last;
      const {state}=simulate(data,roster,undefined,undefined,40,{
        action(s,u){if(u.side===s.sides[0] && !s.result)last=structuredClone(s);}
      });
      if(state.result!=='lose' || !last)throw Error('구판 패배 직전 저장 준비 실패');
      fixture.retry={save:{...save,battle:last},end:rosterOf(state),version:step.battle.fieldVersion,rows:step.battle.rows};
    }
    fixtures.push(fixture);
  }
}
console.log(JSON.stringify(fixtures));
"""]).decode('utf8'))


def check(page, url, width):
    errors = []
    page.set_default_timeout(60000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url,wait_until='load')
    for f in fixtures:
        save = f['save']
        battle = save['battle']
        step = save['step']
        # 320px와 PC는 신판, 390px에서는 같은 전투의 전후를 함께 확인한다.
        if width != 390 and f['previous']:
            continue
        page.evaluate("""f=>{
          for(const k of ['yeoljeon-ghorid','yeoljeon-licunxu'])localStorage.removeItem(k);
          localStorage.setItem(f.key,JSON.stringify(f.save));
          localStorage.setItem('yeoljeon-battle-controls',JSON.stringify({weather:false,unitMotion:false,automatic:4,talkDelay:1}));
        }""", f)
        page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.locator('#actions button').first.wait_for()
        expect(page.locator('#heading')).to_have_text(f['title'])
        page.locator('#overview').click()
        canvas = page.locator('#field-map canvas')
        expect(canvas).to_be_visible()
        assert page.locator('#field-map').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        x,y=f['x'],f['y']
        rows = battle['rows']
        feature = ('여울' if f['previous'] else '나루터') if step=='karasu' else ('성벽' if f['previous'] else '닫힌 문')
        # 키보드로 지도의 가장자리에 맞춘 뒤 두 전투에서 바뀐 칸을 직접 선택한다.
        canvas.focus()
        for key,n in [('ArrowLeft',len(rows[0])),('ArrowUp',len(rows)),('ArrowRight',x),('ArrowDown',y)]:
            for _ in range(n):
                page.keyboard.press(key)
        point = page.locator('#field-map .map-point')
        expect(point).to_contain_text(f'{x+1}열 {y+1}행')
        expect(point).to_contain_text(feature)
        page.keyboard.press('Enter')
        expect(canvas).not_to_be_visible()
        page.wait_for_timeout(550)
        if os.environ.get('B4_SCREENSHOTS') and width==390:
            path=Path(os.environ['B4_SCREENSHOTS']) / (step+('-before.png' if f['previous'] else '-after.png'))
            page.locator('#map').screenshot(path=path)
        if step=='zhenzhou':
            if page.locator('#report').is_visible():
                page.locator('#report').click()
            expect(page.locator('.mission:visible')).to_contain_text('7열 5행' if f['previous'] else '7열 5행, 8열 5행')
            if page.locator('#field-report').is_visible():
                page.locator('#field-report form button').click()
        loaded = page.evaluate("k=>JSON.parse(localStorage.getItem(k)).battle",f['key'])
        assert loaded['rows']==rows and loaded['fieldVersion']==battle['fieldVersion']
        assert loaded['start']==battle['start']
        assert not errors,errors
        print('PASS', width, step, feature, 'v'+str(loaded['fieldVersion']), flush=True)
        if 'retry' in f:
            retry=f['retry']
            page.evaluate("f=>localStorage.setItem(f.key,JSON.stringify(f.retry.save))", f)
            page.reload(wait_until='domcontentloaded')
            page.get_by_text('이어서 하기',exact=True).first.click()
            page.locator('#actions').get_by_text('자동 전투',exact=True).click()
            page.locator('#result[data-outcome="defeat"] #again').click()
            page.locator('#muster-go').click()
            page.locator('#next:visible, #overview:visible:enabled').first.wait_for()
            for _ in range(12):
                if not page.locator('#next').is_visible():
                    break
                page.locator('#next').click()
            expect(page.locator('#overview')).to_be_enabled()
            fresh=page.evaluate("k=>JSON.parse(localStorage.getItem(k)).battle",f['key'])
            assert fresh['fieldVersion']==retry['version'] and fresh['rows']==retry['rows']
            roster={u['officer']:{'level':u['level'],'exp':u['exp']} for u in fresh['units']
                    if u['side']==fresh['sides'][0] and u['general']}
            assert roster==retry['end'], (roster,retry['end'])
            assert not errors,errors
            print('PASS 구판 패배 → 재출전 → 새 지도와 출전 장수 성장 이월',flush=True)


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B4_URL',f'http://127.0.0.1:{server.server_port}/')
    browser=pw.chromium.launch(channel='chrome')
    for width in (390,320,1280):
        page=browser.new_page(viewport={'width':width,'height':760 if width==320 else 844},
            is_mobile=width<500,has_touch=width<500,service_workers='block')
        try:
            check(page,url,width)
        except Exception:
            if os.getenv('B4_SCREENSHOTS'):
                page.screenshot(path=Path(os.environ['B4_SCREENSHOTS'])/'error.png')
            raise
        finally:
            page.close()
    browser.close()
    server.shutdown()
