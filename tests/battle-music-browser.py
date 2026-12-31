"""옥포와 클레이디온에서 실제 Chrome의 전투 음악과 대화 중 음량 변화를 확인한다."""
import json
import os
import subprocess
from contextlib import ExitStack
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass


saved = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { chronicles } from './data/chronicles.js';
import { officers } from './data/officers.js';
import { joinedRoster } from './src/battle/muster.js';
import { createBattle } from './src/battle/state.js';
import { startEvents } from './src/battle/events.js';
const saves = {};
for (const [id,step] of [['yisunsin','okpo'],['basilII','kleidion']]) {
  const book = chronicles.find(b=>b.id===id);
  const data = book.steps.find(s=>s.id===step).battle;
  const roster = joinedRoster(data,officers,{});
  const battle = createBattle(data,officers,roster);
  startEvents(battle,data);
  saves[step]=[book.saveKey,JSON.stringify({version:1,step,introduced:step,battle,roster,records:{},savedAt:Date.now()})];
}
console.log(JSON.stringify(saves));
"""]))


# 실제 음원 디코딩과 재생은 Chrome에 맡긴다. 반복 소스에서 출력까지의 볼륨과 배속만 읽는다.
watch_audio = """
const edges=new WeakMap(), loops=new Set();
const connect=AudioNode.prototype.connect;
AudioNode.prototype.connect=function(node,...rest){
  const result=connect.call(this,node,...rest);
  edges.set(this,node);
  return result;
};
const start=AudioBufferSourceNode.prototype.start;
AudioBufferSourceNode.prototype.start=function(...args){
  const result=start.apply(this,args);
  if(this.loop){
    loops.add(this);
    this.addEventListener('ended',()=>loops.delete(this),{once:true});
  }
  return result;
};
window.musicProbe=()=>{
  const playing=[];
  for(const source of loops){
    if(source.context.state!=='running' || !source.buffer) continue;
    let gain=1;
    const seen=new Set();
    for(let n=source;n && !seen.has(n);n=edges.get(n)){
      seen.add(n);
      if(n instanceof GainNode) gain*=n.gain.value;
    }
    if(gain>0.0001) playing.push({gain,rate:source.playbackRate.value});
  }
  return playing;
};
"""


def capture(page, name):
    folder = os.environ.get('STORY_SCREENSHOTS')
    if folder:
        Path(folder).mkdir(parents=True, exist_ok=True)
        page.screenshot(path=Path(folder)/(name+'.png'))


def settings(page):
    page.locator('#sound').click()
    dialog = page.locator('dialog#sound-settings')
    expect(dialog).to_be_visible()
    expect(dialog.locator('#music-title')).not_to_be_empty()
    expect(dialog.locator('#music-status')).not_to_be_empty()
    assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1 && d.getBoundingClientRect().width<=innerWidth+1')
    return dialog


def close_settings(dialog):
    dialog.get_by_text('닫기', exact=True).click()
    expect(dialog).to_be_hidden()


def change(dialog, name, checked):
    control = dialog.locator('#'+name)
    if control.is_checked() != checked:
        label = dialog.locator(f'label[for="{name}"],label:has(#{name})')
        (label.first if label.count() else control).click()
    expect(control).to_be_checked(checked=checked)


def resume(page):
    page.get_by_text('이어서 하기', exact=True).first.click()
    page.get_by_text('자동 전투', exact=True).first.wait_for()


def audible(page):
    page.wait_for_function('()=>musicProbe().length===1 && musicProbe()[0].rate===1', timeout=45000)


def silent(page):
    page.wait_for_function('()=>musicProbe().length===0', timeout=10000)


def mobile(page, tracks):
    audible(page)
    assert len(tracks) == 1 and tracks[0].endswith('/tide.mp3'), tracks
    dialog = settings(page)
    expect(dialog.locator('#music-title')).to_contain_text('물살을 가르는 북')
    expect(dialog.locator('#music-on')).to_be_checked()
    expect(dialog.locator('#effects-on')).to_be_checked()
    capture(page, 'music-mobile')
    page.set_viewport_size(dict(width=568, height=320))
    assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1 && d.getBoundingClientRect().height<=innerHeight+1')
    close_settings(dialog)
    page.set_viewport_size(dict(width=320, height=568))
    dialog = settings(page)
    volume = dialog.locator('#music-volume')
    initial = int(volume.input_value())
    volume.press('ArrowLeft' if initial>50 else 'ArrowRight')
    chosen = volume.input_value()
    assert int(chosen) != initial
    change(dialog, 'effects-on', False)
    audible(page)
    expect(dialog.locator('#music-on')).to_be_checked()
    close_settings(dialog)
    page.reload()
    resume(page)
    audible(page)
    dialog = settings(page)
    expect(dialog.locator('#effects-on')).not_to_be_checked()
    expect(dialog.locator('#music-volume')).to_have_value(chosen)
    change(dialog, 'effects-on', True)
    change(dialog, 'music-on', False)
    silent(page)
    expect(dialog.locator('#effects-on')).to_be_checked()
    close_settings(dialog)
    count = len(tracks)
    page.reload()
    resume(page)
    dialog = settings(page)
    expect(dialog.locator('#music-on')).not_to_be_checked()
    expect(dialog.locator('#effects-on')).to_be_checked()
    assert len(tracks) == count, tracks
    print('PASS 옥포 해전, 320px, 효과음·음악 독립 설정, 음량 저장과 꺼진 상태의 요청 차단', flush=True)


def desktop(page, tracks):
    audible(page)
    assert len(tracks) == 1 and not tracks[0].endswith('/tide.mp3'), tracks
    dialog = settings(page)
    capture(page, 'music-desktop')
    close_settings(dialog)
    page.locator('#pace').click()
    audible(page)
    assert page.evaluate('musicProbe()[0].rate') == 1
    page.locator('#pace').click()
    page.locator('#pace').click()
    page.wait_for_timeout(750)
    normal = page.evaluate('musicProbe()[0].gain')
    for _ in range(2):
        page.get_by_text('턴 종료', exact=True).first.click()
    page.locator('#story.overlay').wait_for()
    page.wait_for_function('g=>musicProbe().length===1 && musicProbe()[0].gain<g*0.95', arg=normal, timeout=10000)
    quiet = page.evaluate('musicProbe()[0].gain')
    page.locator('#skip').click()
    page.wait_for_function('g=>musicProbe().length===1 && musicProbe()[0].gain>=g*0.98', arg=normal, timeout=10000)
    page.locator('#battle-menu').click()
    page.locator('#menu').get_by_text('처음 화면으로', exact=True).click()
    silent(page)
    assert len(tracks) == 1, tracks
    print('PASS 클레이디온, PC, 배속 독립, 대화 시 감쇠·복원, 전투 이탈 시 정지', normal, quiet, flush=True)


def unavailable(page, tracks):
    assert not tracks
    dialog = settings(page)
    expect(dialog.locator('#effects-on')).not_to_be_checked()
    expect(dialog.locator('#music-on')).not_to_be_checked()
    with page.expect_request('**/audio/battle/**'):
        change(dialog, 'music-on', True)
    close_settings(dialog)
    page.get_by_text('턴 종료', exact=True).first.click()
    page.get_by_text('턴 종료', exact=True).first.click()
    page.locator('#story.overlay').wait_for()
    silent(page)
    print('PASS 구형 소리 끔 설정, 음악 파일 503에서도 2턴 대화 진행', flush=True)


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw, ExitStack() as cleanup:
    Thread(target=server.serve_forever, daemon=True).start()
    cleanup.callback(server.shutdown)
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    cleanup.callback(browser.close)
    for w,h,step,check in [(320,568,'okpo',mobile),(1280,800,'kleidion',desktop),(390,844,'kleidion',unavailable)]:
        page = browser.new_page(viewport=dict(width=w,height=h), is_mobile=w<500, has_touch=w<500,
                                service_workers='block', reduced_motion='reduce')
        page.set_default_timeout(60000)
        errors,tracks = [],[]
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: tracks.append(urlsplit(r.url).path) if '/audio/battle/' in r.url else None)
        if check is unavailable:
            # 이 브라우저의 음원 요청만 가로채고 공개 서버에는 보내지 않는다.
            page.route('**/audio/battle/**', lambda route: route.fulfill(status=503, body=''))
        page.add_init_script(watch_audio)
        page.add_init_script("""
          if(window===top && location.protocol.startsWith('http')){
            localStorage.setItem(...%s);
            const key='yeoljeon-battle-controls';
            if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({manual:4,automatic:4}));
            if(%s) localStorage.setItem('world-history-sound','off');
          }
        """ % (json.dumps(saved[step]), json.dumps(check is unavailable)))
        page.goto(url)
        if version:
            assert version in page.content()
        page.get_by_text('이어서 하기', exact=True).first.wait_for()
        assert not tracks, tracks
        resume(page)
        check(page, tracks)
        assert not errors, errors
        page.close()

    # 새 설치에는 음원이 없고, 들은 곡만 오프라인으로 이어서 재생할 수 있다.
    page = browser.new_page(viewport=dict(width=390,height=844), is_mobile=True, has_touch=True)
    page.set_default_timeout(60000)
    page.add_init_script(watch_audio)
    page.goto(url)
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    cached = """async()=>{const names=await caches.keys();const urls=[];
      for(const name of names)for(const req of await (await caches.open(name)).keys())
        if(req.url.includes('/audio/battle/'))urls.push(req.url.split('/').pop());
      return urls;}"""
    assert page.evaluate(cached)==[]
    page.evaluate('pair=>localStorage.setItem(...pair)', saved['okpo'])
    page.reload()
    resume(page)
    audible(page)
    assert page.evaluate(cached)==['tide.mp3']
    page.context.set_offline(True)
    page.reload()
    resume(page)
    audible(page)
    expect(settings(page).locator('#music-title')).to_contain_text('물살을 가르는 북')
    print('PASS 새 설치 시 음원 제외, 옥포 한 곡만 저장, 오프라인 재시작과 재생', flush=True)
