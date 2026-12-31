"""B10 · 모바일과 PC에서 도감 비교, 실전 첫 공격, 옛 저장과 전술 선택을 확인한다."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import shutil
import subprocess
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (ConnectionResetError, BrokenPipeError):
            pass


fixtures = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {books,battles} from './tools/simulate.mjs';
import {officers} from './data/officers.js';
import {createBattle,getUnit} from './src/battle/state.js';
import {joinedRoster} from './src/battle/muster.js';
import {approaches} from './src/battle/approach.js';
import {attack,moveUnit} from './src/battle/actions.js';
import {directOrders} from './src/battle/discipline.js';
import {startEvents} from './src/battle/events.js';
import {factorText} from './src/ui/corps-guide.js';
const items=[];
for (const [book,id,unit] of [['yisunsin','geonwon','yimongseo'],['blackPrince','ep161x0','blackPrinceBow'],
    ['mehmedII','mmSveti','mehmedIIBow'],['leonidas','leImmortals','infantry-1']]) {
  const b=books.find(b=>b.id===book);
  const data=battles(b).find(s=>s.id===id).battle;
  const roster=joinedRoster(data,officers,book==='yisunsin'?{[unit]:{level:40,exp:19}}:{});
  const battle=createBattle(data,officers,roster);
  startEvents(battle,data);
  directOrders(battle,true);
  const saved={version:1,levelPlan:'separated',step:id,introduced:id,records:{},roster,battle};
  const item={book,unit,key:b.saveKey,saved};
  items.push(item);
  if (book==='leonidas') continue;
  const s=structuredClone(battle), a=getUnit(s,unit);
  const targets=approaches(s,unit);
  if(targets.size!==1)throw Error(book+' targets '+targets.size);
  const [[target,p]]=targets, d=getUnit(s,target);
  item.index=s.units.filter(u=>u.side===s.side && !u.acted).indexOf(a);
  if (p.x!==a.x||p.y!==a.y) moveUnit(s,unit,p.x,p.y);
  item.note=factorText(s,a,d);
  item.damage=attack(s,unit,target).damage;
  item.after=[a,d];
}
console.log(JSON.stringify(items));
"""]))
shots = os.getenv('B10_SCREENSHOTS')


def check(page, url, width):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(25000)

    def capture(key):
        if shots and width == 390:
            page.screenshot(path=Path(shots)/(key+'.png'))

    def resume(f, mode='new'):
        page.evaluate("""([keys,f,mode])=>{
          for(const key of keys)localStorage.removeItem(key);
          if(mode==='old')for(const u of f.saved.battle.units){delete u.corps;delete u.basicOrders;}
          if(mode==='muster')f.saved.battle=null;
          localStorage.setItem(f.key,JSON.stringify({...f.saved,savedAt:Date.now()}));
        }""", [[x['key'] for x in fixtures],f,mode])
        page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        if mode=='muster':
            page.locator('#muster-choose .bio-name').first.wait_for()
            return
        if width == 390:
            page.locator('#report').click()
            toggle = page.locator('#field-report .corps-auto input')
            if mode == 'old':
                expect(toggle).to_be_hidden()
            else:
                expect(toggle).to_be_visible()
                expect(toggle).to_be_checked(checked=f['book']!='yisunsin')
                toggle.set_checked(f['book']!='mehmedII')
                assert page.evaluate("JSON.parse(localStorage.getItem('yeoljeon-battle-controls')).autoCorps") == (f['book']!='mehmedII')
            page.locator('#field-report form button').click()
        for _ in range(f['index']+1):
            page.locator('#actions button').filter(has_text='다음 부대').click()
        expect(command).to_be_visible()

    page.goto(url)
    page.get_by_text('장수 도감',exact=True).first.click()
    page.locator('.open-corps').click()
    modal = page.locator('.corps-guide')
    before = page.evaluate('JSON.stringify(localStorage)')
    pick = lambda key,v: modal.locator('[name="'+key+'"]').select_option(v)
    expect(modal.locator('[name=id] option')).to_have_count(20)
    expect(modal.locator('[name=foe] option')).to_have_count(13)
    expect(modal).to_contain_text('×0.864')
    capture('cross')
    pick('id','rocket')
    pick('foe','infantry')
    pick('level','40')
    expect(modal).to_contain_text('433')
    expect(modal).to_contain_text('사거리 3 · 반격 1')
    capture('rocket')
    pick('mode','basic')
    expect(modal.locator('tbody tr')).to_have_count(2)
    pick('mode','special')
    expect(modal).to_contain_text('413')
    pick('side','defend')
    pick('tile','c')
    pick('id','immortal')
    expect(modal).to_contain_text('×0.86')
    for key in modal.locator('[name=id] option').evaluate_all('all=>all.map(x=>x.value)'):
        pick('id',key)
        assert modal.evaluate("""e=>e.scrollWidth<=e.clientWidth+1 && e.querySelector('tbody tr')
            && e.getBoundingClientRect().bottom<=innerHeight+1"""), (width,key)
    assert page.evaluate('JSON.stringify(localStorage)') == before
    modal.locator('button').click()
    expect(modal).to_have_count(0)
    command=page.locator('#command')
    note=command.locator('p')
    for f in fixtures[:-1]:
        resume(f)
        command.get_by_text('공격',exact=True).first.click()
        expect(note).to_contain_text(f['note'])
        expect(note).to_contain_text('−'+str(f['damage']))
        assert command.evaluate("""e=>{
          const b=e.getBoundingClientRect(),p=e.querySelector('p');
          return b.x>=-1 && b.y>=-1 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
              p.scrollWidth<=p.clientWidth+1 && p.scrollHeight<=p.clientHeight+1;
        }"""),(width,f['book'],note.inner_text(),command.bounding_box())
        capture(f['book'])
        command.locator('button.primary').click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()
        actual = page.evaluate('key=>JSON.parse(localStorage.getItem(key)).battle.units',f['key'])
        for expected in f['after']:
            current=next(u for u in actual if u['id']==expected['id'])
            for k in ['x','y','troops','acted','level','exp','corps']:
                assert current.get(k)==expected.get(k),(k,current,expected)
        print('PASS',width,f['book'],f['damage'],flush=True)

    resume(fixtures[1],'old')
    command.get_by_text('공격',exact=True).first.click()
    expect(command.locator('button.primary')).to_be_visible()
    expect(note).not_to_contain_text('병종 합계')
    resume(fixtures[-1],'muster')
    expect(page.locator('#muster-enemy')).to_contain_text('지휘대(불사부대)')
    expect(page.locator('#muster-enemy')).to_contain_text('방패병')
    assert page.locator('#muster .scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    capture('leonidas')
    assert not errors,errors


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
    for width in [390,320,1280]:
        page=browser.new_page(viewport={'width':width,'height':720 if width==320 else 844},
                              is_mobile=width<500,has_touch=width<500,service_workers='block')
        try:
            check(page,os.getenv('B10_URL',f'http://127.0.0.1:{server.server_port}/'),width)
        except Exception:
            page.screenshot(path='dist/b10-error.png')
            raise
        finally:
            page.close()
    browser.close()
    server.shutdown()
