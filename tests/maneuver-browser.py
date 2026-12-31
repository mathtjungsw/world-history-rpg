"""격리한 Chrome에서 전차의 기동 사격과 코끼리의 밀어내기을 대조한다."""
import json
import os
import re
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
import {joinedRoster} from './src/battle/muster.js';
import {directOrders} from './src/battle/discipline.js';
import {approaches} from './src/battle/approach.js';
function save(id,positions) {
  const step=battles(books.find(b=>b.id===id))[0];
  const roster=joinedRoster(step.battle,officers,{[id]:{level:40,exp:0}});
  const battle=createBattle(step.battle,officers,roster);
  // 예고와 실제 피해를 비교할 시험 대형이다. 원래 열전 자료와 시작 표식은 유지한다.
  if(battle.units.length!==positions.length)throw Error(id);
  battle.units.forEach((u,i)=>{
    const [x,y]=positions[i];
    Object.assign(u,{x,y,level:40,troops:3000,maxTroops:3000,attack:100,defense:100});
  });
  if(id==='chandragupta')battle.units[6].ai='advance';
  directOrders(battle,true);
  const choices=approaches(battle,id);
  if(choices.size!==1)throw Error(id+': '+[...choices.keys()]);
  directOrders(battle,false);
  return {version:1,levelPlan:'separated',step:step.id,introduced:step.id,records:{},roster,battle,savedAt:Date.now()};
}
console.log(JSON.stringify({
  thutmose:save('thutmose',[[4,4],[1,2],[0,3],[1,6],[2,7],[0,5],[1,5],[12,1],[11,0],[11,7],[12,3],[13,4],[12,5],[5,4],[13,6],[12,6],[11,2],[11,8]]),
  chandragupta:save('chandragupta',[[4,4],[2,3],[3,5],[2,6],[1,4],[11,5],[5,4],[10,6],[11,2],[10,3],[11,7]]),
}));
"""]))
shots=os.getenv('B7_SCREENSHOTS')


def check(page,url,width,before):
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.add_init_script("""if (!localStorage.getItem('b7test')) {
        localStorage.setItem('b7test','yes');
        localStorage.setItem('yeoljeon-thutmose',JSON.stringify({...""" + json.dumps(fixtures['thutmose']) + """,savedAt:Date.now()}));
    }""")

    def resume(book=None):
        if book:
            page.evaluate("""([ids,book,s])=>{
                for(const id of ids)localStorage.removeItem('yeoljeon-'+id);
                localStorage.setItem('yeoljeon-'+book,JSON.stringify({...s,savedAt:Date.now()}));
            }""",[list(fixtures),book,fixtures[book]])
        if page.url=='about:blank':
            page.goto(url,wait_until='domcontentloaded')
        else:
            page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.locator('#actions button').first.wait_for()

    def saved(book):
        return page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",book)

    note=page.locator('#command p')
    buttons=page.locator('#command button')

    def preview(label='공격'):
        page.locator('#actions button').first.click()
        buttons.filter(has_text=label).first.click()
        expect(note).to_be_visible()

    def finish():
        page.locator('#command button.primary').click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()

    def capture(name):
        page.wait_for_timeout(420)
        assert page.locator('#command').evaluate("""e=>{
          const b=e.getBoundingClientRect();
          return b.x>=-1 && b.y>=-1 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
            [...e.querySelectorAll('button,p:not([hidden])'),...document.querySelectorAll('#actions button')]
              .every(i=>i.scrollWidth<=i.clientWidth+1 && i.scrollHeight<=i.clientHeight+1);
        }"""),(name,note.inner_text(),page.locator('#command').bounding_box())
        if shots and width==390:
            page.screenshot(path=Path(shots)/(name+('-before' if before else '-after')+'.png'))

    def result_capture(name):
        if shots and width==390 and not before:
            page.wait_for_timeout(420)
            page.screenshot(path=Path(shots)/(name+'-result.png'))

    resume()
    preview('공격' if before else '기동 사격')
    if not before:
        expect(note).to_contain_text('반격 범위 밖')
        first=note.inner_text()
        page.get_by_text('다른 위치',exact=False).first.click()
        expect(note).not_to_have_text(first)
        buttons.filter(has_text='뒤로').click()
        assert saved('thutmose')['units'][0]['x']==4
        buttons.filter(has_text='기동 사격').click()
        expect(note).to_have_text(first)
    capture('chariot')
    expected_counter=int(re.search(r'반격 피해 (\d+)',note.inner_text())[1]) if before else 0
    finish()
    chariot=saved('thutmose')['units']
    assert chariot[0]['acted'] and chariot[0]['troops']==3000-expected_counter
    assert chariot[13]['troops']==1875 and expected_counter==(315 if before else 0)
    result_capture('chariot')
    assert abs(chariot[0]['x']-5)+abs(chariot[0]['y']-4)==(1 if before else 2)

    resume('chandragupta')
    preview()
    if not before:
        expect(note).to_contain_text('밀기 가능')
        push=page.locator('#actions button').filter(has_text='밀어내기')
        push.click()
        expect(note).to_contain_text('밀어내기 · 오른쪽 한 칸')
        buttons.filter(has_text='밀기 해제').click()
        expect(note).to_contain_text('밀기 가능')
        assert saved('chandragupta')['units'][6]['x']==5
        push.click()
    capture('elephant')
    loss=int(re.search(r'반격 피해 (\d+)',note.inner_text())[1])
    finish()
    if not before and width==390:
        resume()
    result_capture('elephant')
    units=saved('chandragupta')['units']
    assert units[0]['acted'] and units[0]['x']==4 and units[0]['troops']==3000-loss
    # 인도전투코끼리는 평지에서 위력 10%가 붙는다. 밀기 자체는 피해를 추가하지 않는다.
    assert units[6]['x']==(5 if before else 6) and units[6]['troops']==1762 and loss==296
    if not before:
        resume('chandragupta')
        preview()
        finish()
        regular=saved('chandragupta')['units']
        assert regular[6]['x']==5 and regular[6]['troops']==1762 and regular[0]['troops']==3000-loss
    assert not errors,errors
    print('PASS',width,'B6' if before else 'B7','전차',chariot[0]['x'],chariot[0]['y'],expected_counter,
          '코끼리',loss,'적 좌표',units[6]['x'],units[6]['y'],flush=True)


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    server.previous=None
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B7_URL',f'http://127.0.0.1:{server.server_port}/')
    browser=pw.chromium.launch(channel='chrome')
    # 비교 사진을 만들 때만 로컬에서 이전 커밋의 게임도 같은 배치로 연다.
    cases=[(390,False),(320,False),(1280,False)]
    if shots and not os.getenv('B7_URL'):
        cases.append((390,True))
    for width,before in cases:
        page=browser.new_page(viewport={'width':width,'height':760 if width==320 else 844},
            is_mobile=width<500,has_touch=width<500,service_workers='block')
        if before:
            server.previous=subprocess.check_output(['git','show','261e3c18aa0c4ce70fecc13d03fc8245a29c2402:game.js'])
        try:
            check(page,url,width,before)
        except Exception:
            if shots:
                page.screenshot(path='dist/b7-error.png')
            raise
        page.close()
    browser.close()
    server.shutdown()
