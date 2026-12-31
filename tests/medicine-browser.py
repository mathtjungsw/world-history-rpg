"""B3 시나리오 저장을 독립 브라우저에서 재개해 실제 예고, 취소, 행동과 이어하기를 대조한다."""
import json
import os
import re
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


fixture = subprocess.check_output(['node', '--input-type=module', '-e', """
import { books, battles } from './tools/simulate.mjs';
import { officers } from './data/officers.js';
import { createBattle, getUnit } from './src/battle/state.js';
import { joinedRoster } from './src/battle/muster.js';
const book=books.find(b=>b.id==='saladin');
const step=battles(book)[0];
const roster=joinedRoster(step.battle,officers,{isaHakkari:{level:20,exp:0}});
const battle=createBattle(step.battle,officers,roster);
const u=getUnit(battle,'isaHakkari');
// 한 부대만 사거리 안에 둔다. 바로 옆 동료까지 도울지 선택할 수 있다.
Object.assign(getUnit(battle,'saladin'),{x:7,y:5,troops:180,confused:true,acted:true,skippedByConfusion:true,bound:true});
Object.assign(getUnit(battle,'harimi'),{x:7,y:6,troops:280});
battle.units=[u,...battle.units.filter(other=>u!==other)];
console.log(JSON.stringify({version:1,levelPlan:'separated',step:step.id,introduced:step.id,records:{},roster,battle,savedAt:Date.now()}));
"""]).decode('utf8')
key = 'yeoljeon-saladin'


def capture(page, name):
    if os.environ.get('B3_SCREENSHOTS'):
        page.screenshot(path=Path(os.environ['B3_SCREENSHOTS']) / ('b3-'+name+'.png'))


def resume(page):
    page.get_by_text('이어서 하기', exact=True).first.click()
    page.get_by_text('자동 전투',exact=True).first.wait_for()


def check(page, url, width, order):
    errors = []
    page.set_default_timeout(50000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("if(!localStorage.getItem('"+key+"'))localStorage.setItem('"+key+"',"+json.dumps(fixture)+")")
    page.goto(url, wait_until='domcontentloaded')
    resume(page)

    def saved():
        return page.evaluate("()=>JSON.parse(localStorage.getItem('"+key+"')).battle")

    def fits():
        assert page.locator('#command').evaluate("""e=>{
           const b=e.getBoundingClientRect();
           return b.x>=0 && b.y>=0 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
             [...e.querySelectorAll('button')].every(i=>i.scrollWidth<=i.clientWidth+1 && i.scrollHeight<=i.clientHeight+1);
          }"""), page.locator('#command').bounding_box()

    def report():
        if page.locator('#report').is_visible():
            page.locator('#report').click()
        return page.locator('.medic-auto input:visible')

    def units():
        return {u['id']:u for u in saved()['units']}

    pref = report()
    expect(pref).not_to_be_checked()
    pref.check()
    assert saved()['autoMedic']
    if page.locator('#field-report').is_visible():
        page.locator('#field-report form button').click()
    page.locator('#actions button').first.click()
    command = page.locator('#command')
    note = command.locator('p')
    expect(command).to_contain_text('직접 전용 1')
    fits()
    capture(page, 'order-'+str(width))
    start = units()
    previews = {}
    for name in ['간파','회복','구호']:
        command.get_by_role('button',name=re.compile('^'+name+' [0-9]')).first.click()
        expect(command.locator('button.primary')).to_have_text(name)
        expect(note).to_contain_text('살라딘')
        if name == '간파':
            expect(note).to_contain_text('혼란·이동 봉쇄 해제')
        else:
            expect(note).to_contain_text('지원 경험치')
        if name == '구호':
            expect(note).to_contain_text('알하리미')
        fits()
        previews[name] = note.inner_text()
        capture(page, name+'-'+str(width))
        command.get_by_role('button',name='뒤로').click()
        assert units()==start
    command.get_by_role('button',name=re.compile('^'+order+' [0-9]')).first.click()
    expect(note).to_have_text(previews[order])
    command.locator('button.primary').click()
    page.get_by_text('자동 전투',exact=True).first.wait_for()
    after = units()
    doc = after['isaHakkari']
    assert doc['acted'] and doc['tactics']['heal']==start['isaHakkari']['tactics']['heal']-int(order=='회복')
    assert doc['medic']['earned']==doc['exp'] and '경험치 +'+str(doc['exp']) in previews[order]
    assert doc['medic']['relief']==(order=='구호') and doc['medic']['cleanse']==(order=='간파')
    if order=='간파':
        assert not any(after['saladin'].get(k) for k in ['confused','bound','acted','skippedByConfusion'])
    for id in ['saladin','harimi']:
        gain=after[id]['troops']-start[id]['troops']
        if order=='구호' or (order=='회복' and id=='saladin'):
            assert gain>0 and '병력 +'+str(gain) in previews[order]
        else:
            assert gain==0
    page.reload(wait_until='domcontentloaded')
    resume(page)
    assert units()==after
    expect(report()).to_be_checked()
    assert not errors, errors
    print('PASS',width,order,previews[order].replace(chr(10),' '),'저장·복원',flush=True)


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B3_URL',f'http://127.0.0.1:{server.server_port}/')
    browser=pw.chromium.launch(channel='chrome')
    for width, order in [(390,'구호'),(320,'간파'),(1280,'회복')]:
        page=browser.new_page(viewport={'width':width,'height':760 if width==320 else 844},
            is_mobile=width<500,has_touch=width<500,service_workers='block')
        try:
            check(page,url,width,order)
        except Exception:
            capture(page,'error')
            raise
        page.close()
    browser.close()
    server.shutdown()
