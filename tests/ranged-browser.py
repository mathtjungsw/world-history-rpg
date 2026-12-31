"""격리한 Chrome에서 궁병·궁기병·총병·포병의 예고와 실제 행동을 대조한다."""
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
  if(id==='napoleon')battle.units[0].movedFrom={x:5,y:4};
  directOrders(battle,true);
  const choices=approaches(battle,id);
  if(choices.size!==1)throw Error(id+': '+[...choices.keys()]);
  directOrders(battle,false);
  return {version:1,levelPlan:'separated',step:step.id,introduced:step.id,records:{},roster,battle,savedAt:Date.now()};
}
console.log(JSON.stringify({
  yiseonggye:save('yiseonggye',[[3,4],[2,6],[2,2],[1,3],[10,1],[5,4],[10,2],[10,6],[10,7],[11,4]]),
  nobunaga:save('nobunaga',[[3,4],[2,3],[2,6],[1,4],[3,7],[5,4],[11,4],[10,5],[11,2],[10,3],[11,5],[10,7],[12,6]]),
  napoleon:save('napoleon',[[5,3],[3,2],[3,4],[4,5],[3,5],[8,3],[8,2],[9,3],[10,5],[8,4],[10,2]]),
  yisunsin:save('yisunsin',[[3,5],[2,4],[1,5],[2,7],[11,4],[10,7],[6,5],[11,2],[11,7]]),
}));
"""]))
shots=os.getenv('B6_SCREENSHOTS')


def check(page,url,width,before):
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.add_init_script("""if (!localStorage.getItem('b6test')) {
        localStorage.setItem('b6test','yes');
        localStorage.setItem('yeoljeon-yiseonggye',JSON.stringify({...""" + json.dumps(fixtures['yiseonggye']) + """,savedAt:Date.now()}));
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

    def preference(checked):
        if page.locator('#report').is_visible():
            page.locator('#report').click()
        opt=page.locator('.focus-auto input:visible')
        expect(opt).to_be_visible()
        expect(page.locator('.focus-auto:visible')).to_contain_text('9턴부터')
        assert opt.is_checked()==checked
        opt.set_checked(not checked)
        if page.locator('#field-report').is_visible():
            page.locator('#field-report form button').click()

    note=page.locator('#command p')
    buttons=page.locator('#command button')

    def preview():
        page.locator('#actions button').first.click()
        buttons.filter(has_text='공격').first.click()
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

    resume()
    preview()
    if not before:
        left=page.locator('#actions button').filter(has_text='왼쪽')
        left.click()
        expect(note).to_contain_text('사격 후 이동 · 왼쪽')
        buttons.filter(has_text='이동 해제').click()
        expect(note).not_to_contain_text('사격 후 이동')
        assert saved('yiseonggye')['units'][0]['x']==3
        left.click()
    capture('horse')
    loss=int(re.search(r'반격 피해 (\d+)',note.inner_text())[1])
    finish()
    if width==390 and not before:
        resume()
    horse=saved('yiseonggye')['units'][0]
    assert horse['acted'] and horse['x']==(3 if before else 2) and horse['troops']==3000-loss
    assert before or horse['facing']==-1

    resume('nobunaga')
    if not before:
        preference(False)
    preview()
    if not before:
        expect(note).to_contain_text('집중 사격 +15%')
        expect(note).to_contain_text('반격 범위 밖')
    capture('musket')
    finish()
    gun=saved('nobunaga')
    assert 3000-gun['units'][5]['troops']==(1125 if before else 1294)
    assert before or gun['autoFocus']

    resume('napoleon')
    if not before:
        preference(True)
    preview()
    if not before:
        assert note.inner_text().count('포격 20%')==2
    capture('cannon')
    amounts=[int(n) for n in re.findall(r'−(\d+)',note.inner_text())]
    finish()
    units=saved('napoleon')['units']
    assert [3000-units[i]['troops'] for i in (5,6,7)]==amounts and units[9]['troops']==3000
    assert before or not saved('napoleon')['autoFocus']

    resume('yisunsin')
    preview()
    if not before:
        expect(note).to_contain_text('거리 3칸 / 적 반격 2칸')
        expect(note).to_contain_text('반격 범위 밖')
    capture('archer')
    finish()
    bow=saved('yisunsin')['units']
    assert bow[0]['troops']==3000 and bow[6]['troops']==2100
    assert not errors,errors
    print('PASS',width,'B5' if before else 'B6','이성계',horse['x'],loss,'집중',3000-gun['units'][5]['troops'],'포격',amounts,'궁병',bow[6]['troops'],flush=True)


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    server.previous=None
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B6_URL',f'http://127.0.0.1:{server.server_port}/')
    browser=pw.chromium.launch(channel='chrome')
    # 비교 사진을 만들 때만 로컬에서 이전 커밋의 게임도 같은 배치로 연다.
    cases=[(390,False),(320,False),(1280,False)]
    if shots and not os.getenv('B6_URL'):
        cases.append((390,True))
    for width,before in cases:
        page=browser.new_page(viewport={'width':width,'height':760 if width==320 else 844},
            is_mobile=width<500,has_touch=width<500,service_workers='block')
        if before:
            server.previous=subprocess.check_output(['git','show','955a0666e69c6f3f76cc96ad54176502863ab7e3:game.js'])
        try:
            check(page,url,width,before)
        except Exception:
            if shots:
                page.screenshot(path='dist/b6-error.png')
            raise
        page.close()
    browser.close()
    server.shutdown()
