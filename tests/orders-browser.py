"""B12 · 전황 설정, 자동 전투 중단과 이어하기, 다른 열전의 2턴 대화를 실전 화면에서 검사한다."""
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
import {createBattle} from './src/battle/state.js';
import {joinedRoster} from './src/battle/muster.js';
import {startEvents} from './src/battle/events.js';
const fixtures = [];
for (const [book,step] of [['yisunsin','geonwon'],['basilII','kleidion']]) {
  const b=books.find(x=>x.id===book);
  const data=battles(b).find(s=>s.id===step).battle;
  const roster=joinedRoster(data,officers,{});
  const battle=createBattle(data,officers,roster);
  startEvents(battle,data);
  fixtures.push([b.saveKey,{version:1,levelPlan:'separated',step,introduced:step,records:{},roster,battle}]);
}
console.log(JSON.stringify(fixtures));
"""]))
shots = os.getenv('B12_SCREENSHOTS')


def check(page, url, width):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(40000)
    el = page.locator
    mobile = width < 1000
    panel = el('#field-report' if mobile else '#intel')
    toggle = panel.get_by_role('checkbox',name='병종별 자동 지휘',exact=True)
    auto = el('#actions').get_by_text('자동 전투',exact=True)
    pace = el('#pace')
    page.add_init_script("""
        window.locks=[];
        if (navigator.wakeLock) {
            const request=navigator.wakeLock.request.bind(navigator.wakeLock);
            navigator.wakeLock.request=async type=>{
                const lock=await request(type);
                locks.push(lock);
                return lock;
            };
        }
    """)

    def resume(fixture=None):
        if fixture:
            page.evaluate("""([key,s])=>localStorage.setItem(key,JSON.stringify({...s,savedAt:Date.now()}))""",fixture)
        page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        auto.wait_for()
        if mobile:
            el('#report').click()
        expect(toggle).to_be_enabled()

    def close():
        if mobile:
            panel.locator('form button').click()

    def saved():
        return page.evaluate("key=>JSON.parse(localStorage.getItem(key)).battle",fixtures[0][0])

    def check_manual(battle):
        ready = [u['name'] for u in battle['units']
                 if u['side']==battle['side'] and u['troops'] and not u['acted']]
        assert len(ready)==3 and battle['turn']==1
        button = el('#actions').get_by_text('다음 부대 (3)',exact=True)
        for name in ready + ready[:1]:
            button.click()
            expect(el('#info')).to_contain_text(name)
        el('#actions').get_by_text('취소',exact=True).click()

    page.goto(url)
    resume(fixtures[0])
    expect(toggle).not_to_be_checked()
    expect(toggle).to_have_accessible_description('임무와 주인공 보호를 우선하고 사거리와 반격 위험을 살펴요.')
    toggle.press('Space')
    expect(toggle).to_be_checked()
    assert saved()['autoTactics']
    expect(panel.locator('.corps-auto input')).not_to_be_checked()
    panel.locator('.talk-pref button').click()
    el('#talk-interval').get_by_text('2초',exact=True).click()
    panel.locator('.tactics-auto').evaluate("e=>e.scrollIntoView({block:'center'})")
    assert panel.evaluate("""e=>{
        const label=e.querySelector('.tactics-auto'),r=label.getBoundingClientRect();
        return e.scrollWidth<=e.clientWidth+1 && label.scrollWidth<=label.clientWidth+1 &&
          r.left>=-1 && r.right<=innerWidth+1 && r.height>=44 && r.top>=0 && r.bottom<=innerHeight+1;
    }""")
    if shots:
        Path(shots).mkdir(parents=True,exist_ok=True)
        page.screenshot(path=Path(shots)/f'orders-{width}.png')
    close()

    # 첫 부대가 움직이기 시작한 순간에 속도와 정지 버튼을 눌러 기기별 지연을 배제한다.
    expect(pace).to_have_text('1배속')
    speeds = auto.evaluate("""button=>{
        button.click();
        const pace=document.querySelector('#pace'), before=pace.textContent;
        pace.click();
        const after=pace.textContent;
        [...document.querySelectorAll('#actions button')].find(b=>b.textContent==='자동 전투 멈추기').click();
        return [before,after];
    }""")
    assert speeds==['2배속','4배속']
    auto.wait_for()
    expect(pace).to_have_text('1배속')
    stopped = saved()
    check_manual(stopped)
    resume()
    expect(toggle).to_be_checked()
    expect(panel.locator('.ranks [data-team=ally]').filter(has_text='완료')).to_have_count(1)
    assert saved()['units']==stopped['units']
    close()
    check_manual(stopped)

    # 다른 열전에서도 대화는 자동 전투 배속과 별개로 두 줄을 순서대로 넘긴다.
    resume(fixtures[1])
    expect(toggle).to_be_checked()
    expect(panel.locator('.talk-pref button')).to_contain_text('2초')
    close()
    auto.click()
    el('#talk-auto').wait_for()
    expect(pace).to_have_text('4배속')
    expect(el('#talk-auto')).to_have_attribute('aria-pressed','true')
    expect(el('#talk-delay')).to_contain_text('2초')
    expect(el('#position')).to_have_text('1 / 2')
    # 실제 화면 유지 요청이 승인된 환경에서는 시스템 해제 후 자동 재요청까지 확인한다.
    held = page.evaluate('()=>locks.length===1 && !locks[0].released')
    if held:
        page.evaluate('()=>locks[0].release()')
    expect(el('#position')).to_have_text('2 / 2',timeout=15000)
    expect(el('#story')).to_be_hidden(timeout=15000)
    if held:
        page.wait_for_function('()=>locks.length===2 && !locks[1].released',timeout=5000)
    el('#actions').get_by_text('자동 전투 멈추기',exact=True).click()
    auto.wait_for()
    if mobile:
        el('#report').click()
    panel.locator('#auto-tactics-name').click()
    expect(toggle).not_to_be_checked()
    assert saved()['autoTactics']
    resume([fixtures[0][0],{**fixtures[0][1],'battle':stopped}])
    expect(toggle).not_to_be_checked()
    assert not saved()['autoTactics']
    assert saved()['units']==stopped['units']
    assert not errors,errors
    print('PASS B12',width,'화면 유지 복구' if held else '화면 유지 미지원 또는 미승인',flush=True)


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
    for width,height in [(320,568),(1280,800)]:
        page = browser.new_page(viewport={'width':width,'height':height},is_mobile=width<1000,
                                has_touch=width<1000,service_workers='block')
        try:
            check(page,f'http://127.0.0.1:{server.server_port}/',width)
        finally:
            page.close()
    browser.close()
    server.shutdown()
