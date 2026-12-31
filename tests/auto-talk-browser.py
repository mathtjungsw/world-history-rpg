"""클레이디온 2턴의 두 줄로 자동 전투 대화, 수동 진행, 설정 복원을 검사한다."""
import json
import os
import subprocess
from contextlib import ExitStack
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass


fixture = subprocess.check_output(['node', '--input-type=module', '-e', """
import { chronicles } from './data/chronicles.js';
import { officers } from './data/officers.js';
import { joinedRoster } from './src/battle/muster.js';
import { createBattle } from './src/battle/state.js';
import { startEvents } from './src/battle/events.js';
const step = 'kleidion';
const data = chronicles.find(b=>b.id==='basilII').steps.find(s=>s.id===step).battle;
const roster = joinedRoster(data,officers,{});
const battle = createBattle(data,officers,roster);
startEvents(battle,data);
console.log(JSON.stringify({version:1,step,introduced:step,battle,roster,records:{},savedAt:Date.now()}));
"""]).decode('utf8')


def capture(page, name):
    folder = os.environ.get('STORY_SCREENSHOTS')
    if folder:
        Path(folder).mkdir(parents=True, exist_ok=True)
        page.screenshot(path=Path(folder)/(name+'.png'))


def resume(page):
    page.get_by_text('이어서 하기', exact=True).first.click()
    page.get_by_text('자동 전투', exact=True).first.wait_for()


def select_delay(page, button, seconds, photo=False):
    button.click()
    dialog = page.locator('dialog#talk-interval')
    expect(dialog).to_be_visible()
    for n in range(1, 11):
        expect(dialog.get_by_text(f'{n}초', exact=True)).to_be_visible()
    assert dialog.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    if photo:
        capture(page, 'talk-interval')
    dialog.get_by_text(f'{seconds}초', exact=True).click()
    expect(dialog).to_be_hidden()
    expect(button).to_contain_text(f'{seconds}초')


def check_wake(page):
    # 기기에 따라 요청 자체가 거부될 수 있다. 승인된 Chrome에서는 실제 잠금을 풀어 복구까지 확인한다.
    info = page.evaluate('()=>[wakeCalls,wakeLocks.length,wakeError]')
    if info[2] or not page.evaluate('()=>!!navigator.wakeLock'):
        print('Wake lock unavailable', info, flush=True)
        return
    assert info[:2] == [1, 1], info
    page.evaluate('()=>wakeLocks[0].release()')
    page.wait_for_function('()=>wakeLocks.length===2 && !wakeLocks[1].released', timeout=10000)
    print('PASS Chrome screen wake lock, release and reacquire during auto dialogue', flush=True)


def mobile(page):
    story = page.locator('#story.overlay')
    toggle = page.locator('#talk-auto')
    delay = page.locator('#talk-delay')
    position = page.locator('#position')
    auto = page.get_by_text('자동 전투', exact=True).first
    auto.click()
    toggle.wait_for()
    expect(toggle).to_have_attribute('aria-pressed', 'true')
    expect(delay).to_contain_text('3초')
    select_delay(page, delay, 10, photo=True)
    expect(position).to_have_text('1 / 2')
    assert page.locator('#talk').evaluate("""e=>e.scrollWidth<=e.clientWidth+1 &&
      ['#skip','#talk-auto','#talk-delay','#next'].every(id=>{
        const b=document.querySelector(id),r=b.getBoundingClientRect();
        return r.width>0 && r.left>=-1 && r.right<=innerWidth+1 &&
          r.top>=0 && r.bottom<=innerHeight+1 && b.scrollWidth<=b.clientWidth+1
      })""")
    capture(page, 'talk-mobile')
    check_wake(page)
    expect(position).to_have_text('1 / 2')
    select_delay(page, delay, 1)
    toggle.click()
    expect(toggle).to_have_attribute('aria-pressed', 'false')
    page.wait_for_timeout(1500)
    expect(position).to_have_text('1 / 2')
    capture(page, 'talk-paused')

    # 같은 전투를 새로 열어 설정만 유지되고 수동 조작은 그대로인지 확인한다.
    page.reload()
    resume(page)
    page.locator('#report').click()
    prefs = page.locator('#field-report .talk-pref')
    expect(prefs.locator('input')).not_to_be_checked()
    expect(prefs.locator('button')).to_contain_text('1초')
    prefs.locator('input').check()
    select_delay(page, prefs.locator('button'), 2)
    prefs.scroll_into_view_if_needed()
    capture(page, 'talk-settings')
    page.locator('#field-report form button').click()
    for _ in range(2):
        page.get_by_text('턴 종료', exact=True).first.click()
    story.wait_for()
    expect(toggle).to_be_hidden()
    expect(delay).to_be_hidden()
    # 수동 전투에는 게임 효과 안내도 덧붙으므로 총 줄 수가 달라진다.
    first = page.locator('#line')
    expect(first).to_contain_text('황제가 정면에서')
    page.wait_for_timeout(2400)
    expect(first).to_contain_text('황제가 정면에서')
    expect(story).to_be_visible()
    page.locator('#skip').click()
    auto.wait_for()

    page.reload()
    resume(page)
    auto.click()
    toggle.wait_for()
    expect(toggle).to_have_attribute('aria-pressed', 'true')
    expect(delay).to_contain_text('2초')
    page.locator('#read-log').click()
    log = page.locator('#story-log')
    expect(log).to_be_visible()
    page.wait_for_timeout(2500)
    expect(position).to_have_text('1 / 2')
    expect(log).to_be_visible()
    log.locator('form button').click()
    # 좁은 화면에서 '더 보기'가 먼저 실행되는 경우도 기다린다.
    expect(position).to_have_text('2 / 2', timeout=16000)
    expect(story).to_be_hidden(timeout=16000)
    print('PASS 320px, 1~10초, 끄기, 설정 복원, 수동 진행, 대화록 일시 정지와 재개', flush=True)


def desktop(page):
    prefs = page.locator('#intel .talk-pref')
    expect(prefs.locator('input')).to_be_checked()
    expect(prefs.locator('button')).to_contain_text('3초')
    # 실제 화면 변경 시각을 사용해 자동 전투 4배속도 대화는 줄당 3초인지 확인한다.
    page.evaluate("""()=>{
      window.timings=[];
      const root=document.querySelector('#story'), position=document.querySelector('#position');
      new MutationObserver(()=>{
        const label=root.hidden ? 'end' : position.textContent;
        if(label!==timings.at(-1)?.label) timings.push({label,at:performance.now()});
      }).observe(root,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true});
    }""")
    page.get_by_text('자동 전투', exact=True).first.click()
    page.locator('#talk-auto').wait_for()
    expect(page.locator('#talk-delay')).to_contain_text('3초')
    expect(page.locator('#pace')).to_have_text('4배속')
    capture(page, 'talk-desktop')
    expect(page.locator('#story')).to_be_hidden(timeout=16000)
    times = page.evaluate('()=>timings.slice(-3)')
    assert [v['label'] for v in times] == ['1 / 2', '2 / 2', 'end'], times
    assert all(b['at']-a['at'] >= 2800 for a,b in zip(times, times[1:])), times
    print('PASS PC, 4배속에서도 두 줄 자동 진행', times, flush=True)


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw, ExitStack() as cleanup:
    Thread(target=server.serve_forever, daemon=True).start()
    cleanup.callback(server.shutdown)
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    cleanup.callback(browser.close)
    for w,h,check in [(320,568,mobile),(1280,800,desktop)]:
        page = browser.new_page(viewport=dict(width=w,height=h), is_mobile=w<500, has_touch=w<500,
                                service_workers='block', reduced_motion='reduce')
        page.set_default_timeout(60000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        # Playwright의 격리된 브라우저에만 저장한다. 새로 열 때마다 1턴을 재현하되 설정은 보존한다.
        page.add_init_script("""
          if(window===top && location.protocol.startsWith('http')){
            window.wakeLocks=[];
            window.wakeCalls=0;
            window.wakeError=null;
            if(navigator.wakeLock){
              const request=navigator.wakeLock.request.bind(navigator.wakeLock);
              navigator.wakeLock.request=async type=>{
                wakeCalls++;
                try {
                  const lock=await request(type);
                  wakeLocks.push(lock);
                  return lock;
                } catch(e){ window.wakeError=e.name; throw e; }
              };
            }
            localStorage.setItem('yeoljeon-basilII',%s);
            const key='yeoljeon-battle-controls';
            if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({manual:4, automatic:4}));
          }
        """ % json.dumps(fixture))
        page.goto(url)
        if version:
            assert version in page.content()
        resume(page)
        check(page)
        assert not errors, errors
        page.close()
