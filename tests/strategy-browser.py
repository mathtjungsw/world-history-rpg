"""책략가 5턴 저장을 임시 Chrome 프로필에 넣어 지형 책략 선택, 취소, 사용, 재개를 검사한다."""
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


fixture = subprocess.check_output(['node', '--input-type=module', '-e', """
import { books, battles } from './tools/simulate.mjs';
import { officers } from './data/officers.js';
import { createBattle } from './src/battle/state.js';
import { joinedRoster } from './src/battle/muster.js';
import { replenish } from './src/battle/strategy.js';
const book=books.find(b=>b.id==='zhugeliang');
const step=battles(book)[0];
const roster=joinedRoster(step.battle,officers,{zhugeliang:{level:30,exp:0}});
const battle=createBattle(step.battle,officers,roster);
const u=battle.units[0];
battle.turn=5;
u.troops=Math.floor(u.maxTroops/2);
u.tactics.fire-=2;
replenish(u,5);
// 여울에 진입한 창병 한 부대만 지형 책략의 사거리에 놓는다.
Object.assign(battle.units.find(v=>v.id==='spear-1'),{x:1,y:7});
console.log(JSON.stringify({version:1,levelPlan:'separated',step:step.id,introduced:step.id,records:{},roster,battle,savedAt:Date.now()}));
"""]).decode('utf8')
key = 'yeoljeon-zhugeliang'


def resume(page):
    page.get_by_text('이어서 하기', exact=True).first.click()
    page.locator('#actions button').first.wait_for()


def capture(page, name):
    if os.environ.get('B2_SCREENSHOTS'):
        page.screenshot(path=Path(os.environ['B2_SCREENSHOTS']) / (name+'.png'))


def check_auto_orders(page):
    def setting():
        report = page.locator('#report')
        if report.is_visible():
            report.click()
        return page.locator('.skill-auto input:visible')

    toggle = setting()
    expect(toggle).not_to_be_checked()
    toggle.check()
    expect(page.locator('.strategy-auto input:visible')).to_be_checked()
    page.locator('.medic-auto input:visible').check()
    # 같은 브라우저에서 다른 열전의 처음 시작한 전투를 불러온다.
    other = subprocess.check_output(['node', '--input-type=module', '-e', """
import { books, battles } from './tools/simulate.mjs';
import { officers } from './data/officers.js';
import { createBattle } from './src/battle/state.js';
import { joinedRoster } from './src/battle/muster.js';
const step=battles(books.find(b=>b.id==='alexander')).find(s=>s.id==='lyginos');
const roster=joinedRoster(step.battle,officers,{});
const battle=createBattle(step.battle,officers,roster);
console.log(JSON.stringify({version:1,levelPlan:'separated',step:step.id,introduced:step.id,records:{},roster,battle,savedAt:Date.now()}));
"""]).decode('utf8')
    page.evaluate("s=>localStorage.setItem('yeoljeon-alexander',s)",other)
    page.reload(wait_until='domcontentloaded')
    resume(page)
    toggle = setting()
    expect(toggle).to_be_checked()
    for name in ['strategy','medic']:
        expect(page.locator('.'+name+'-auto input:visible')).to_be_checked()
    page.locator('.corps-auto input:visible').check()
    current = page.evaluate("JSON.parse(localStorage.getItem('yeoljeon-alexander')).battle")
    assert all(current[k] for k in ['autoSkill','autoMedic','autoStrategy','autoCorps'])
    toggle.uncheck()
    page.locator('.medic-auto input:visible').uncheck()
    page.locator('.strategy-auto input:visible').uncheck()
    # 켜진 상태로 저장한 제갈량 전투를 다시 열어도 마지막 선택은 꺼짐이다.
    page.evaluate("localStorage.removeItem('yeoljeon-alexander')")
    page.reload(wait_until='domcontentloaded')
    resume(page)
    expect(setting()).not_to_be_checked()
    for name in ['strategy','medic']:
        expect(page.locator('.'+name+'-auto input:visible')).not_to_be_checked()
    assert page.evaluate("JSON.parse(localStorage.getItem('yeoljeon-battle-controls')).autoCorps")
    print('PASS 자동 설정 제갈량 → 알렉산드로스 → 제갈량 켜기·끄기 유지',flush=True)


def check(page, url, width):
    errors = []
    page.set_default_timeout(40000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("if(!localStorage.getItem('"+key+"'))localStorage.setItem('"+key+"',"+json.dumps(fixture)+")")
    page.goto(url, wait_until='domcontentloaded')
    resume(page)
    def saved():
        return page.evaluate("()=>JSON.parse(localStorage.getItem('"+key+"')).battle")
    def select():
        page.locator('#actions button').first.click()
        page.locator('#command button').first.wait_for()
    def fits():
        assert page.locator('#command').evaluate("""e=>{
           const b=e.getBoundingClientRect();
           return b.x>=0 && b.y>=0 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
             [...e.querySelectorAll('button')].every(i=>i.scrollWidth<=i.clientWidth+1 && i.scrollHeight<=i.clientHeight+1);
          }"""), page.locator('#command').bounding_box()
    assert not saved().get('autoStrategy')
    report = page.locator('#report')
    if report.is_visible():
        report.click()
    pref=page.locator('.strategy-auto input:visible')
    expect(pref).not_to_be_checked()
    text=page.locator('.rank-route:visible')
    expect(text).to_contain_text('화계 자동 1회 · 직접 전용 2회')
    pref.check()
    expect(text).to_contain_text('화계 자동 2회 · 직접 전용 1회')
    assert saved()['autoStrategy']
    if page.locator('#field-report').is_visible():
        page.locator('#field-report form button').click()
    select()
    plan=page.locator('#command button').filter(has_text='지형 책략')
    expect(plan).to_be_enabled()
    expect(page.locator('#command')).to_contain_text('자동 2 · 직접 전용 1')
    fits()
    capture(page, 'b2-unit-'+str(width))
    plan.click()
    note=page.locator('#command p')
    expect(note).to_contain_text('수계')
    fits()
    before=note.inner_text()
    capture(page, 'b2-preview-'+str(width))
    page.locator('#command button').filter(has_text='뒤로').click()
    assert not saved()['units'][0]['strategy']['used']
    target=lambda b:next(u for u in b['units'] if u['id']=='spear-1')
    start=target(saved())['troops']
    plan.click()
    expect(note).to_have_text(before)
    page.locator('#command button.primary').click()
    page.get_by_text('자동 전투',exact=True).first.wait_for()
    battle=saved()
    assert battle['units'][0]['strategy']['used']
    damage=start-target(battle)['troops']
    assert damage>0 and '피해 '+str(damage)+' ' in before, (before,damage)
    page.reload(wait_until='domcontentloaded')
    resume(page)
    assert saved()['autoStrategy']
    unit=saved()['units'][0]
    assert unit['acted'] and unit['strategy']['used'] and unit['tactics']['fire']==3
    assert target(saved())['troops']==start-damage
    if width == 390:
        check_auto_orders(page)
    assert not errors,errors
    print('PASS',width,'수계',damage,'저장·복원',flush=True)


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B2_URL',f'http://127.0.0.1:{server.server_port}/')
    browser=pw.chromium.launch(channel='chrome')
    for width in (390,320,1280):
        page=browser.new_page(viewport={'width':width,'height':760 if width==320 else 844},
            is_mobile=width<500,has_touch=width<500,service_workers='block')
        try:
            check(page,url,width)
        except Exception:
            capture(page,'b2-error')
            raise
        page.close()
    browser.close()
    server.shutdown()
