"""격리한 Chrome에서 테르모필레와 이소스의 출전·대기·전투 저장·옛 명단을 확인한다."""
import json
import os
import shutil
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.server.previous and self.path.split('?')[0]=='/game.js':
            self.send_response(200)
            self.send_header('Content-Type','application/javascript')
            self.send_header('Content-Length',str(len(self.server.previous)))
            self.end_headers()
            self.wfile.write(self.server.previous)
        else:
            super().do_GET()

    def log_message(self, *args):
        pass


fixtures = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {books,battles} from './tools/simulate.mjs';
import {officers} from './data/officers.js';
import {createBattle} from './src/battle/state.js';
import {joinedRoster,recommended} from './src/battle/muster.js';
function save(id,key,old,deploy) {
  const step=battles(books.find(b=>b.id===id)).find(s=>s.id===key);
  const d=old ? step.battle.priorField : step.battle;
  const roster=joinedRoster(d,officers,{});
  const file={version:1,levelPlan:'separated',step:key,introduced:key,records:{},roster,battle:null};
  if(deploy) {
    const picks=recommended(d,officers).map(o=>!old&&o==='perdikkas'?'attalosAg':o);
    file.battle=createBattle(d,officers,roster,picks);
    const name=id==='leonidas'?(old?'leonidasScout':'dienekes'):(old?'perdikkas':'attalosAg');
    const unit=file.battle.units.find(u=>u.id===name);
    // 전투 사본에서 산기슭에 세운다. 원래 지도, 능력치와 적 배치는 유지한다.
    if(id==='alexander')Object.assign(unit,{x:6,y:2});
    for(const u of file.battle.units) {
      if(u===unit)break;
      u.acted=true;
    }
  }
  return file;
}
const pair=(id,key)=>[save(id,key,false,true),save(id,key,true,true),save(id,key,false,false)];
console.log(JSON.stringify({leonidas:pair('leonidas','leGate'),alexander:pair('alexander','issos')}));
"""]))
shots=os.getenv('B8_SCREENSHOTS')


def check(page,url,width,before):
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.add_init_script("""if (!localStorage.getItem('b8test')) {
        localStorage.setItem('b8test','yes');
        localStorage.setItem('yeoljeon-leonidas',JSON.stringify({...""" + json.dumps(fixtures['leonidas'][int(before)]) + """,savedAt:Date.now()}));
    }""")

    def resume(book=None,index=0):
        if book:
            page.evaluate("""([ids,book,s])=>{
                for(const id of ids)localStorage.removeItem('yeoljeon-'+id);
                localStorage.setItem('yeoljeon-'+book,JSON.stringify({...s,savedAt:Date.now()}));
            }""",[list(fixtures),book,fixtures[book][index]])
        if page.url=='about:blank':
            page.goto(url,wait_until='domcontentloaded')
        else:
            page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.locator('#muster-choose .bio-name' if index==2 else '#actions button').first.wait_for()

    def unit(book,name):
        return page.evaluate("([id,w])=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle.units.find(u=>u.id===w)",[book,name])

    def capture(name,frame):
        page.wait_for_timeout(430)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if shots and width==390:
            page.screenshot(path=Path(shots)/(name+'-'+frame+'.png'))

    def select(name):
        page.locator('#actions button').first.click()
        command=page.locator('#command')
        expect(command).to_be_visible()
        assert command.evaluate("""e=>{
          const b=e.getBoundingClientRect();
          return b.x>=-1 && b.y>=-1 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
            [...e.querySelectorAll('button'),...document.querySelectorAll('#actions button')]
              .every(i=>i.scrollWidth<=i.clientWidth+1 && i.scrollHeight<=i.clientHeight+1);
        }"""),(name,command.inner_text(),command.bounding_box())

    def profile(book,name,key,rule):
        resume(book,2)
        pick=page.locator('#muster-choose .bio-name').filter(has_text=name).first
        pick.scroll_into_view_if_needed()
        card=page.locator('#muster-choose .officer').filter(has=page.locator('.bio-name').filter(has_text=name))
        card.locator('.officer-toggle').click()
        assert card.inner_text().count(rule)==1,card.inner_text()
        assert page.locator('#muster .scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        pick.click()
        expect(page.locator('#profile[open]')).to_be_visible()
        expect(page.locator('#profile-name')).to_have_text(name)
        expect(page.locator('#profile-facts dd')).to_contain_text('게임에서는')
        capture(key,'profile')
        page.locator('#profile-close').click()
        expect(page.locator('#profile')).to_be_hidden()
        gear=page.locator('#muster .equipment-guide')
        gear.locator('summary').click()
        expect(gear).to_contain_text('둥근 방패와 창' if book=='leonidas' else '아그리아네스의 투창')
        assert gear.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        page.locator('#muster-suggest').click()
        pick=page.get_by_label(name+' 출전 선택',exact=True)
        if book=='alexander':
            expect(pick).to_have_attribute('aria-pressed','false')
            page.get_by_label('페르디카스 출전 선택',exact=True).click()
            pick.click()
        expect(pick).to_have_attribute('aria-pressed','true')
        page.locator('#muster-go').click()
        expect(page.locator('#battle')).to_be_visible()
        for _ in range(18):
            if page.locator('#actions button').first.is_visible():
                break
            page.keyboard.press('Enter')
            page.wait_for_timeout(300)
        page.locator('#actions button').first.wait_for()
        actor='dienekes' if book=='leonidas' else 'attalosAg'
        assert unit(book,actor)['type']==key

    def wait(label):
        page.locator('#command button').filter(has_text=label).first.click()
        expect(page.locator('#command')).to_be_hidden()
        page.locator('#actions button').first.wait_for()

    resume()
    select('shield')
    if not before:
        expect(page.locator('#command')).to_contain_text('방패 대기')
        expect(page.locator('#command')).to_contain_text('30%')
    capture('shield','before' if before else 'after')
    wait('대기' if before else '방패 대기')
    if before:
        assert unit('leonidas','leonidasScout')['acted']
    else:
        assert unit('leonidas','dienekes')['braced']
        resume()
        assert unit('leonidas','dienekes')['braced']
        profile('leonidas','디에네케스','shield','방패 대기')

    resume('alexander',int(before))
    select('mountain')
    capture('mountain','before' if before else 'after')
    wait('대기')
    assert unit('alexander','perdikkas' if before else 'attalosAg')['acted']
    if not before:
        profile('alexander','아탈로스','mountain','숲 이동 비용 1')
        resume('leonidas',1)
        select('old')
        expect(page.locator('#command')).not_to_contain_text('방패 대기')
        wait('대기')
        assert unit('leonidas','leonidasScout')['acted']
    assert not errors,errors
    print('PASS',width,'B7' if before else 'B8','테르모필레 · 이소스',flush=True)


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    server.previous=None
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B8_URL',f'http://127.0.0.1:{server.server_port}/')
    chromium=shutil.which('chromium') or shutil.which('google-chrome')
    browser=pw.chromium.launch(executable_path=chromium) if chromium else pw.chromium.launch(channel='chrome')
    # 비교 사진을 만들 때만 로컬에서 이전 커밋의 게임도 같은 배치로 연다.
    cases=[(390,False),(320,False),(1280,False)]
    if shots and not os.getenv('B8_URL'):
        cases.append((390,True))
    for width,before in cases:
        page=browser.new_page(viewport={'width':width,'height':760 if width==320 else 844},
            is_mobile=width<500,has_touch=width<500,service_workers='block')
        if before:
            server.previous=subprocess.check_output(['git','show','131d4c036f7a3544d961e74cc8e1a1a326123064:game.js'])
        try:
            check(page,url,width,before)
        except Exception:
            if shots:
                page.screenshot(path='dist/b8-error.png')
            raise
        page.close()
    browser.close()
    server.shutdown()
