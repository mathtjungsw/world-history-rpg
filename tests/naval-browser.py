"""격리한 Chromium에서 실전 첫 배치로 B9 명령을 누르고 저장과 전후 화면을 대조한다."""
import json
from io import BytesIO
import os
import shutil
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

fixtures = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import {books,battles} from './tools/simulate.mjs';
import {officers} from './data/officers.js';
import {createBattle,getUnit} from './src/battle/state.js';
import {joinedRoster} from './src/battle/muster.js';
import {navalPreview,navalPositions} from './src/battle/naval.js';
import {navalAttack} from './src/battle/actions.js';
import {directOrders} from './src/battle/discipline.js';
import {startEvents} from './src/battle/events.js';
// B8 기본 자동 첫 출전 시점의 장수별 레벨과 경험치.
const base={
  garibaldi:{},
  hannibal:{hannibal:[131,47],synhalus:[120,210],hanno:[129,163],magilus:[123,198],himilco:[128,105]},
  yisunsin:{yisunsin:[18,115],yieonryang:[15,0],jeongun:[16,243],nadaeyong:[10,40],gwonjun:[9,190],eoyeongdam:[15,264]},
  nelson:{nelson:[50,187],foleyT:[48,194],murrayNav:[40,0],blighW:[44,22],fremantleT:[41,54],thompsonTB:[39,17],riouE:[44,126]},
};
const cases=[];
for(const [book,id,unit] of [['garibaldi','ep124Plata','garibaldiScout'],['yisunsin','sacheon','yieonryang'],
    ['hannibal','serpents','hanno'],['nelson','copenhagen','thompsonTB']]) {
  const b=books.find(b=>b.id===book);
  const data=battles(b).find(step=>step.id===id).battle;
  const roster=joinedRoster(data,officers,Object.fromEntries(
    Object.entries(base[book]).map(([id,[level,exp]])=>[id,{level,exp}])));
  const battle=createBattle(data,officers,roster);
  startEvents(battle,data);
  directOrders(battle,true);
  const ship=getUnit(battle,unit);
  const targets=[...navalPositions(battle,ship).keys()];
  if(targets.length!==1)throw Error(book+' '+targets);
  const [target]=targets;
  const {options,order,fight}=navalPreview(battle,unit,target);
  const after=structuredClone(battle);
  navalAttack(after,unit,target);
  const index=battle.units.filter(u=>u.side===battle.side && !u.acted).indexOf(ship);
  const saved={version:1,levelPlan:'separated',step:id,introduced:id,records:{},roster,battle};
  cases.push({key:b.saveKey,book,saved,index,unit,target,type:ship.type,options:options.length,
    label:order.name,damage:fight.damage,counter:fight.counter,after:[getUnit(after,unit),getUnit(after,target)]});
}
console.log(JSON.stringify(cases));
"""]))
shots = os.getenv('B9_SCREENSHOTS')


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.server.old and self.path.split('?')[0]=='/game.js':
            self.send_response(200)
            self.send_header('Content-Type','application/javascript')
            self.send_header('Content-Length',str(len(self.server.old)))
            self.end_headers()
            self.copyfile(BytesIO(self.server.old),self.wfile)
        else:
            super().do_GET()

    def copyfile(self,source,outputfile):
        # 장면을 바꾸면 브라우저가 이전 페이지의 백그라운드 요청을 취소한다.
        try:
            super().copyfile(source,outputfile)
        except (ConnectionResetError,BrokenPipeError):
            pass

    def log_message(self,*args):
        pass


def check(page, url, width, previous):
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(20000)
    page.goto(url,wait_until='load')
    command=page.locator('#command')
    note=command.locator('p')
    buttons=command.locator('button')
    keys=[f['key'] for f in fixtures]

    def resume(f,mode='new'):
        page.evaluate("""([keys,key,save,mode])=>{
          for(const id of keys)localStorage.removeItem(id);
          if(mode==='legacy')for(const u of save.battle.units)delete u.navalUsed;
          if(mode==='muster')save.battle=null;
          localStorage.setItem(key,JSON.stringify({...save,savedAt:Date.now()}));
        }""",[keys,f['key'],f['saved'],mode])
        page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        if mode=='muster':
            page.locator('#muster-choose .bio-name').first.wait_for()
            return
        for _ in range(f['index']+1):
            page.locator('#actions button').filter(has_text='다음 부대').click()
        expect(command).to_be_visible()

    def saved(f):
        return page.evaluate('key=>JSON.parse(localStorage.getItem(key)).battle',f['key'])

    def capture(name,menu=True):
        page.wait_for_timeout(440)
        if menu:
            assert command.evaluate("""e=>{
              const b=e.getBoundingClientRect();
              return b.x>=-1 && b.y>=-1 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
                [...e.querySelectorAll('button,p:not([hidden])'),...document.querySelectorAll('#actions button')]
                .every(i=>i.scrollWidth<=i.clientWidth+1 && i.scrollHeight<=i.clientHeight+1);
            }"""),(name,width,command.inner_text(),command.bounding_box())
        if shots and width==390:
            page.screenshot(path=Path(shots)/(name+'.png'))

    for f in fixtures:
        label=f['label']
        resume(f,'legacy' if previous else 'new')
        button=buttons.filter(has_text=label)
        if previous:
            expect(button).to_have_count(0)
            capture(f['type']+'-before')
            continue
        expect(button).to_be_enabled()
        capture(f['type']+'-after')
        button.click()
        expect(note).to_contain_text(label)
        expect(note).to_contain_text('−'+str(f['damage']))
        expect(note).to_contain_text('반격 피해 '+str(f['counter']) if f['counter'] else '반격 없음')
        old=note.inner_text()
        if f['options']>1:
            page.locator('#actions button').filter(has_text='다른 위치').click()
            expect(note).not_to_have_text(old)
        buttons.filter(has_text='뒤로').click()
        assert not next(u for u in saved(f)['units'] if u['id']==f['unit'])['navalUsed']
        button.click()
        expect(note).to_have_text(old)
        capture(f['type']+'-preview')
        command.locator('button.primary').click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()
        actual=saved(f)['units']
        for expected in f['after']:
            current=next(u for u in actual if u['id']==expected['id'])
            for k in ['x','y','troops','acted','level','exp','navalUsed']:
                assert current.get(k)==expected.get(k),(f['type'],k,current,expected)
        capture(f['type']+'-result',False)
        print('PASS',width,f['type'],label,f['damage'],f['counter'],flush=True)

    if not previous:
        page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.locator('#actions button').first.wait_for()
        assert next(u for u in saved(fixtures[-1])['units'] if u['id']==fixtures[-1]['unit'])['navalUsed']
        resume(fixtures[0],'legacy')
        expect(command).not_to_contain_text('근접 돌입')
        resume(fixtures[1],'muster')
        expect(page.locator('#muster-enemy')).to_contain_text('육상')
        ship=page.locator('#muster .officer').filter(has=page.get_by_text('이언량',exact=True))
        ship.locator('.officer-toggle').click()
        expect(ship).to_contain_text('직선 돌격')
        expect(ship).to_contain_text('승선')
        assert page.locator('#muster .scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    assert not errors,errors


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    server.old=None
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B9_URL',f'http://127.0.0.1:{server.server_port}/')
    browser=pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
    cases=[(390,False),(320,False),(1280,False)]
    if shots and not os.getenv('B9_URL'):
        cases.append((390,True))
    for width,before in cases:
        page=browser.new_page(viewport={'width':width,'height':720 if width==320 else 844},
                              is_mobile=width<500,has_touch=width<500,service_workers='block')
        if before:
            server.old=subprocess.check_output(['git','show','efc3a780e4233e742d7d5d5d5027928d3f903134:game.js'])
        try:
            check(page,url,width,before)
        except Exception:
            page.screenshot(path='dist/b9-error.png')
            print(page.locator('body').inner_text()[:600])
            raise
        page.close()
    browser.close()
    server.shutdown()
