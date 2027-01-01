"""B13 · B1의 재현, #120의 본편 저장을 현행 설치판으로 넘겨 오프라인에서 확인한다."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--retry', action='store_true', help='B1 재현 대신 #120 정군산 재도전 검증')
retry = parser.parse_args().retry
old_ref = 'afe00f55' if retry else '85739335'
assets = ('index.html', 'style.css', 'game.js', 'manifest.webmanifest', 'sw.js')


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except (ConnectionResetError, BrokenPipeError):
            pass


def version(site):
    return re.search(r'game\.js\?v=([0-9a-f]+)', (site/'sw.js').read_text())[1]


def inspect_game(context, url, site):
    errors = []
    old, new = version(site), version(Path('.'))
    print(old_ref, old, '→', new, flush=True)

    def open_page(w, h):
        page = context.new_page()
        page.set_viewport_size({'width':w, 'height':h})
        page.set_default_timeout(90000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(url, wait_until='domcontentloaded')
        page.get_by_text('장수 도감', exact=True).first.wait_for()
        return page

    def capture(name):
        if path := os.getenv('B13_SCREENSHOTS'):
            Path(path).mkdir(parents=True, exist_ok=True)
            page.screenshot(path=Path(path)/(name+'.png'))

    def read(key):
        return page.evaluate("k=>JSON.parse(localStorage.getItem('yeoljeon-'+k))", key)

    def click(text):
        page.get_by_text(text, exact=True).first.click()

    def finish(hero, last, chapter):
        # 마지막 이야기 직전에만 시험 저장을 만든다. 내 장수와 전투 기록은 넣지 않는다.
        assert hero not in (read('mine') or {}).get('officers', {})
        page.evaluate("""([hero,step])=>localStorage.setItem('yeoljeon-'+hero,JSON.stringify({
            version:1,levelPlan:'separated',step,battle:null,roster:{},records:{},savedAt:Date.now()}))""",
            [hero,last])
        page.reload(wait_until='domcontentloaded')
        click('이어서 하기')
        page.locator('#skip').click()
        page.locator('#title-choices button').filter(has_text='전투 골라 하기').first.click()
        assert read(hero)['step']=='end'
        assert read('mine')['officers'][hero]=={'level':1, 'exp':0}
        page.locator('#title-choices button').filter(has_text=chapter).click()
        page.locator('#muster-suggest').click()
        print('영입·재현', hero, chapter, flush=True)

    def start_battle():
        page.locator('#muster-go').click()
        page.locator('#skip:visible, #actions button:visible').first.wait_for()
        if page.locator('#skip').is_visible():
            page.locator('#skip').click()
        page.locator('#actions').get_by_text('자동 전투',exact=True).wait_for()

    def deploy(hero, chapter):
        start_battle()
        saved = read(hero+'-free')
        assert saved['step']==chapter
        b = saved['battle']
        assert next(u for u in b['units'] if u['officer']==hero)['level']==1
        return b

    def wait_unit(touch):
        if touch:
            page.locator('#actions button').filter(has_text='다음 부대').tap()
        else:
            page.keyboard.press('n')
        page.locator('#command button').filter(has_text='대기').first.click()
        page.locator('#actions').get_by_text('자동 전투',exact=True).wait_for()

    def album(hero, name):
        click('장수 도감')
        page.get_by_label('도감 검색').fill(name)
        page.locator('.tile:not(.met)').filter(has_text=name).first.click()
        expect(page.locator('#profile-name')).to_have_text(name)
        page.locator('#profile .open-growth').click()
        dialog = page.locator('.growth-guide[open]')
        expect(dialog).to_contain_text('내 장수 · 레벨 1')
        assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
        capture(hero+'-album')
        dialog.get_by_text('닫기', exact=True).click()
        page.locator('#profile-close').click()
        click('뒤로')

    def update_offline(w, h):
        nonlocal page
        for name in assets:
            shutil.copyfile(name, site/name)
        page.evaluate("""async()=>{
            const sw=navigator.serviceWorker, reg=await sw.ready;
            sw.addEventListener('controllerchange',()=>window.claimed=true,{once:true});
            await reg.update()
        }""")
        page.wait_for_function("()=>window.claimed && navigator.serviceWorker.controller?.state==='activated'")
        caches = page.evaluate('caches.keys()')
        assert 'world-history-rpg-'+new in caches and 'world-history-rpg-'+old not in caches
        context.set_offline(True)
        page.close()
        page = open_page(w,h)
        assert new in page.content() and not page.evaluate('navigator.onLine')

    def retry_dingjun():
        trial = json.loads(Path('docs/balance/b12/retry.json').read_text())['trials'][0]
        assert trial['id']=='dingjun' and trial['spent']==10
        entry = trial['retry']['entry']

        def auto():
            return page.locator('#actions').get_by_text('자동 전투',exact=True)

        def deploy_trial():
            page.evaluate("""roster=>localStorage.setItem('yeoljeon-liubei',JSON.stringify({
                version:1,levelPlan:'separated',step:'dingjun',introduced:'dingjun',
                battle:null,records:{},roster,savedAt:Date.now()}))""",entry)
            page.reload(wait_until='domcontentloaded')
            click('이어서 하기')
            page.locator('#muster-suggest').click()
            start_battle()
            state = read('liubei')['battle']
            assert {u['officer']:{'level':u['level'],'exp':u['exp']} for u in state['units']
                    if u['side']==state['sides'][0] and u['general']}==entry

        def victory():
            enabled = {k for k,v in read('liubei')['battle'].items() if k.startswith('auto') and v}
            assert enabled=={'autoCorps','autoTactics'},enabled
            auto().click()
            page.locator('#result[open]').wait_for(timeout=120000)
            state = read('liubei')
            record = state['records']['dingjun']
            assert record['turns']==trial['retry']['turns']==2 and state['battle'] is None
            assert any(b['text']=='장수 전원 생존' and b['done'] for b in record['bonus'])
            return state['roster']

        deploy_trial()
        auto().evaluate("""button=>{
            button.click();
            [...document.querySelectorAll('#actions button')].find(b=>b.textContent==='자동 전투 멈추기').click();
        }""")
        auto().wait_for()
        saved = read('liubei')
        old_keys = ['autoSkill','autoStrategy','autoMedic','autoCorps','autoCover','autoFocus']
        assert 'autoTactics' not in saved['battle']
        assert all(saved['battle'][k] is False for k in old_keys)
        assert [u['id'] for u in saved['battle']['units'] if u['acted']]==['zhaoyun']
        update_offline(390,844)
        click('이어서 하기')
        auto().wait_for()
        current = read('liubei')
        assert current['battle'].pop('autoTactics') is False
        assert {**saved,'savedAt':0}=={**current,'savedAt':0}
        expect(page.locator('#actions')).to_contain_text('다음 부대 (7)')
        page.locator('#report').click()
        for toggle in ['corps','tactics']:
            page.locator('#field-report .'+toggle+'-auto input').check()
        page.locator('#field-report form button').click()
        first = victory()
        capture('dingjun')
        deploy_trial()
        assert victory()==first
        print('정군산 10패 후 이어하기 및 처음부터 재도전 모두 2턴 전원 생존, 성장 일치',flush=True)

    page = open_page(390,844) if retry else open_page(320,568)
    page.wait_for_function("()=>navigator.serviceWorker.controller?.state==='activated'")
    assert 'world-history-rpg-'+old in page.evaluate('caches.keys()')
    if retry:
        retry_dingjun()
        assert not errors,errors
        return
    finish('ghorid','redFlower','라비강의 코끼리')
    deploy('ghorid','lahore')
    wait_unit(True)
    main = read('ghorid')
    saved = read('ghorid-free')
    original = saved['battle']
    assert original['rows'][4][2:4]=='rr'
    assert sum(u['acted'] for u in original['units'])==1
    capture('old')
    print('B1 재현 대기', [u['id'] for u in original['units'] if u['acted']], flush=True)

    update_offline(320,568)
    assert read('ghorid-free')==saved
    click('이어서 하기')
    page.locator('#actions').get_by_text('자동 전투',exact=True).wait_for()
    restored = read('ghorid-free')['battle']
    for key in ('rows','start','units','turn','side'):
        assert restored[key]==original[key],key
    assert not restored['autoTactics']
    assert read('ghorid')==main
    capture('restored')
    wait_unit(True)
    assert sum(u['acted'] for u in read('ghorid-free')['battle']['units'])==2
    print('320×568 오프라인 복원과 두 번째 행동',flush=True)
    page.close()

    page = open_page(390,844)
    album('ghorid','고르의 무함마드')
    finish('ahmadshah','today','갈대가 우는 나루')
    page.locator('#muster-choose .selected .pick-officer').first.click()
    guest = page.locator('#muster-guests .officer').filter(has_text='고르의 무함마드')
    guest.locator('.officer-toggle').tap()
    expect(guest.locator('.officer-details .open-growth')).to_be_visible()
    guest.locator('.officer-toggle').tap()
    guest.locator('.pick-officer').tap()
    expect(guest.locator('.pick-officer')).to_have_attribute('aria-pressed','true')
    assert page.locator('#muster .scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    capture('guest')
    barari = deploy('ahmadshah','barari')
    assert barari['rows'][5][6]==barari['rows'][8][6]=='N'
    assert next(u for u in barari['units'] if u['officer']=='ghorid')['level']==1
    wait_unit(True)
    paused = read('ahmadshah-free')
    assert read('ghorid')==main and read('ahmadshah')['step']=='end'
    print('390×844 도감·영입·초빙·출전',flush=True)
    page.close()

    page = open_page(1280,800)
    album('ahmadshah','아흐마드 샤 두라니')
    click('이어서 하기')
    page.locator('#actions').get_by_text('자동 전투',exact=True).wait_for()
    assert read('ahmadshah-free')['battle']==paused['battle']
    page.keyboard.press('v')
    expect(page.locator('#pace')).to_have_text('2배속')
    wait_unit(False)
    assert sum(u['acted'] for u in read('ahmadshah-free')['battle']['units'])==2
    expect(page.locator('#intel .tactics-auto input')).not_to_be_checked()
    capture('pc')
    assert not errors,errors
    print('1280×800 도감·이어하기·배속 V·다음 부대 N·대기',flush=True)


ThreadingHTTPServer.request_queue_size = 128
expect.set_options(timeout=25000)
with TemporaryDirectory() as tmp:
    site = Path(tmp)
    for name in assets:
        (site/name).write_bytes(subprocess.check_output(['git','show',old_ref+':'+name]))
    shutil.copytree('icons',site/'icons')
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=site)) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
        context = browser.new_context(has_touch=True, is_mobile=retry, reduced_motion='reduce')
        try:
            inspect_game(context,f'http://127.0.0.1:{server.server_port}/',site)
        finally:
            browser.close()
            server.shutdown()
