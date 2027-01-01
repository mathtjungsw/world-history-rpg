"""B11 · 장수 성장표와 실전 습득, 도감, 성장 실측 자료를 Chrome에서 대조한다."""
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


fixture = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {books,battles} from './tools/simulate.mjs';
import {officers} from './data/officers.js';
import {createBattle,getUnit} from './src/battle/state.js';
import {joinedRoster} from './src/battle/muster.js';
import {startEvents} from './src/battle/events.js';
import {directOrders} from './src/battle/discipline.js';
import {gainExp,EXP} from './src/battle/growth.js';
const book=books.find(b=>b.id==='yisunsin'), id='geonwon', unit='yimongseo';
const data=battles(book).find(s=>s.id===id).battle;
const roster=joinedRoster(data,officers,{[unit]:{level:39,exp:299}});
const battle=createBattle(data,officers,roster);
startEvents(battle,data);
directOrders(battle,true);
const index=battle.units.filter(u=>u.side===battle.side && !u.acted).indexOf(getUnit(battle,unit));
const saved={version:1,levelPlan:'separated',step:id,introduced:id,records:{},roster,battle};
// 결과창 다중 승급 검사용 저장. 이순신이 한 전투에서 1→50이 된 상태로 마지막 일격만 남긴다.
const finish=structuredClone(saved);
gainExp(getUnit(finish.battle,'yisunsin'),49*EXP.level);
const target=getUnit(finish.battle,'cavalry-1');
target.troops=0;
Object.assign(getUnit(finish.battle,'ulginae'),{x:target.x,y:target.y,troops:1});
console.log(JSON.stringify({key:book.saveKey,saved,finish,index}));
"""]))
shots = os.getenv('B11_SCREENSHOTS')


def check(page, url, width):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(50000)
    expect.set_options(timeout=20000)
    el = page.locator
    modal = el('.growth-guide[open]')

    def capture(key):
        if shots and width == 390:
            page.screenshot(path=Path(shots)/(key+'.png'))

    def fits():
        assert modal.evaluate("""e=>e.scrollWidth<=e.clientWidth+1 &&
            e.getBoundingClientRect().bottom<=innerHeight+1"""), (width,modal.inner_text())

    def close():
        modal.get_by_text('닫기',exact=True).click()
        expect(modal).to_have_count(0)

    page.goto(url)
    page.evaluate("""()=>localStorage.setItem('yeoljeon-mine',JSON.stringify({
        version:1,officers:{yisunsin:{level:29,exp:287}}}))""")
    page.reload(wait_until='domcontentloaded')
    page.get_by_text('장수 도감',exact=True).first.click()
    before = page.evaluate('JSON.stringify(localStorage)')
    el('.open-growth-guide').click()
    pick = modal.locator('select')
    expect(pick.locator('option')).to_have_count(45)
    for key in pick.locator('option').evaluate_all('all=>all.map(x=>x.value)'):
        pick.select_option(key)
        fits()
        expect(modal).not_to_contain_text('undefined')
    pick.select_option('rocket')
    expect(modal).to_contain_text('정밀 사격')
    expect(modal).to_contain_text('반격 1')
    capture('types')
    pick.select_option('turtle')
    expect(modal).to_contain_text('직선 돌격')
    expect(modal).not_to_contain_text('정밀 사격')
    close()
    el('.tile').filter(has_text='이순신').first.click()
    # 미습득 기술도 실제 도감에서 해당 인물의 시연으로 바로 연결된다.
    with page.expect_popup() as popup:
        el('#profile .skill-demo').click()
    demo = popup.value
    expect(demo.locator('#pick')).to_have_value('yisunsin')
    expect(demo.locator('#title')).to_contain_text('학익진')
    expect(demo.locator('#info')).to_contain_text('레벨 50 시연')
    demo.locator('#steps button').nth(2).click()
    expect(demo.locator('#result')).to_contain_text('피해')
    demo.close()
    expect(el('#profile')).to_be_visible()
    el('#profile .open-growth').click()
    expect(modal).to_contain_text('내 장수 · 레벨 29')
    expect(modal).to_contain_text('필요 경험치 13')
    expect(modal.locator('.upcoming')).to_contain_text('학익진')
    fits()
    capture('officer')
    pick.select_option('90')
    expect(modal).to_contain_text('필요 경험치 18,013')
    if width < 900:
        page.evaluate('history.back()')
    else:
        page.keyboard.press('Escape')
    expect(modal).to_have_count(0)
    expect(el('#profile')).to_be_visible()
    el('#profile-close').click()
    assert page.evaluate('JSON.stringify(localStorage)') == before

    page.evaluate("""()=>localStorage.setItem('yeoljeon-liubang',JSON.stringify({
        version:1,step:'feng',battle:null,roster:{},records:{},savedAt:Date.now()}))""")
    page.reload(wait_until='domcontentloaded')
    page.get_by_text('이어서 하기',exact=True).first.click()
    el('#muster-choose .officer-toggle').first.wait_for()
    status = el('#muster-status').inner_text()
    for group in ['must','choose','guests']:
        card = el('#muster-'+group+' .officer').first
        toggle = card.locator('.officer-toggle')
        button = card.locator('.officer-details .open-growth')
        expect(toggle).to_have_attribute('aria-expanded','false')
        expect(button).to_be_hidden()
        toggle.tap() if width < 900 else toggle.click()
        expect(button).to_be_visible()
        button.tap() if width < 900 else button.click()
        expect(modal).to_contain_text(card.locator('.bio-name').inner_text())
        expect(modal).to_contain_text('출전 · 레벨')
        fits()
        close()
        expect(toggle).to_have_attribute('aria-expanded','true')
        expect(button).to_be_visible()
        toggle.click()
        expect(button).to_be_hidden()
        assert el('#muster-status').inner_text()==status
    assert el('#muster .scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1')

    def attack(saved):
        page.evaluate("""f=>{
            localStorage.removeItem('yeoljeon-liubang');
            localStorage.removeItem('yeoljeon-mine');
            localStorage.setItem(f.key,JSON.stringify({...f.saved,savedAt:Date.now()}));
        }""", dict(key=fixture['key'], saved=saved))
        page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        for _ in range(fixture['index']+1):
            el('#actions button').filter(has_text='다음 부대').click()
        command = el('#command')
        expect(command).to_be_visible()
        command.get_by_text('공격',exact=True).first.click()
        command.locator('button.primary').click()

    attack(fixture['saved'])
    page.get_by_text('자동 전투',exact=True).first.wait_for()
    actual = page.evaluate('key=>JSON.parse(localStorage.getItem(key)).battle.units',fixture['key'])
    archer = next(u for u in actual if u['id']=='yimongseo')
    assert archer['level']==40 and archer['acted'] and archer['corps']=='rocket',archer
    if el('#report').is_visible():
        el('#report').click()
    el('.unit-card .open-growth').click()
    expect(modal).to_contain_text('전투 중 · 레벨')
    fits()
    close()

    if width == 390:
        attack(fixture['finish'])
        rows = el('#result .growth-list article')
        expect(rows).to_have_count(2, timeout=35000)
        first = rows.first.locator('.rank-note').all_text_contents()
        assert [line.split(' · ')[0] for line in first[:-1]] == [
            '레벨 10','레벨 20','레벨 30','레벨 40','레벨 50'
        ],first
        expect(rows.last).to_contain_text('정밀 사격')
        rows.first.scroll_into_view_if_needed()
        capture('result')

    page.goto(url+'docs/balance/b11/')
    expect(el('#count')).to_contain_text('45종')
    el('#filter').select_option('unseen')
    expect(el('#count')).to_contain_text('3종')
    el('#scope').select_option('books')
    expect(el('#count')).to_contain_text('213편')
    el('#filter').select_option('reached')
    expect(el('#count')).to_contain_text('53편')
    el('#level').select_option('90')
    expect(el('#count')).to_contain_text('36편')
    el('#filter').select_option('later')
    expect(el('#count')).to_contain_text('33편')
    el('#level').select_option('70')
    expect(el('#count')).to_contain_text('50편')
    el('#query').fill('카이사르')
    expect(el('#rows')).to_contain_text('카이사르')
    el('[data-group=heroes]').click()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    capture('report')
    assert not errors,errors
    print('PASS',width,flush=True)


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1',0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
    for width,height in [(390,844),(320,568),(1280,800),(844,390)]:
        page = browser.new_page(viewport={'width':width,'height':height},
                                is_mobile=width<900,has_touch=width<900,service_workers='block')
        try:
            check(page, f'http://127.0.0.1:{server.server_port}/', width)
        except Exception:
            page.screenshot(path='dist/b11-error.png')
            raise
        finally:
            page.close()
    browser.close()
    server.shutdown()
