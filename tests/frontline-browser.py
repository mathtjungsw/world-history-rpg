"""격리한 Chrome에서 보병 엄호의 저장·전환과 창병·기병의 예고/실행을 대조한다."""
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


fixtures = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import {books,battles} from './tools/simulate.mjs';
import {officers} from './data/officers.js';
import {createBattle} from './src/battle/state.js';
import {joinedRoster} from './src/battle/muster.js';
function save(id,stepId,first) {
  const step=battles(books.find(b=>b.id===id)).find(s=>s.id===stepId);
  const roster=joinedRoster(step.battle,officers,{krateros:{level:40,exp:0},alexander:{level:40,exp:0}});
  const battle=createBattle(step.battle,officers,roster);
  if(first){
    // 실제 전장에 시험용 대형을 배치한다. 전투 식별용 start와 시나리오 자료는 유지한다.
    const spots=[[6,4],[6,5],[5,4],[4,5],[7,4],[8,4],[7,2],[9,5],[9,6],[10,4],[10,5]];
    const order=first==='krateros' ? ['krateros','alexander','nikanor'] : ['alexander','nikanor','krateros'];
    const unit=id=>battle.units.find(u=>u.id===id);
    const lineup=[...order.map(unit),...battle.units.filter(u=>!order.includes(u.id))];
    lineup.forEach((u,i)=>{
      const [x,y]=spots[i];
      Object.assign(u,{x,y,level:40,troops:3000,maxTroops:3000,attack:100,defense:100});
    });
    lineup[0].movedFrom={x:5,y:5};
    if(first==='nikanor') [lineup[0],lineup[1]]=[lineup[1],lineup[0]];
    battle.units=lineup;
  }
  return {version:1,levelPlan:'separated',step:step.id,introduced:step.id,records:{},roster,battle,savedAt:Date.now()};
}
console.log(JSON.stringify([save('alexander','haimos','nikanor'),save('alexander','haimos','krateros'),save('yiseonggye','ssangseong')]));
"""]))
shots = os.getenv('B5_SCREENSHOTS')
key = 'yeoljeon-alexander'


def check(page, url, width, before):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("""if (!localStorage.getItem('yeoljeon-alexander') && !localStorage.getItem('yeoljeon-yiseonggye'))
        localStorage.setItem('yeoljeon-alexander',JSON.stringify({...""" + json.dumps(fixtures[0]) + """,savedAt:Date.now()}))""")

    def resume(data=None, name=key):
        if data:
            page.evaluate("""([key,save])=>{
                localStorage.removeItem('yeoljeon-alexander');
                localStorage.removeItem('yeoljeon-yiseonggye');
                localStorage.setItem(key,JSON.stringify({...save,savedAt:Date.now()}));
            }""", [name, data])
        if page.url=='about:blank':
            page.goto(url,wait_until='domcontentloaded')
        else:
            page.reload(wait_until='domcontentloaded')
        page.get_by_text('이어서 하기', exact=True).first.click()
        page.locator('#actions button').first.wait_for()

    def settings():
        if page.locator('#report').is_visible():
            page.locator('#report').click()
        return page.locator('.cover-auto input:visible')

    def command():
        page.locator('#actions button').first.click()
        page.locator('#command button').first.wait_for()

    def capture(name):
        assert page.locator('#command').evaluate("""e=>{
            const b=e.getBoundingClientRect();
            return b.x>=-1 && b.y>=-1 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1 &&
              [...e.querySelectorAll('button,p:not([hidden])')].every(i=>i.scrollWidth<=i.clientWidth+1 && i.scrollHeight<=i.clientHeight+1);
        }"""), (name, page.locator('#command').bounding_box())
        if shots and width==390:
            page.wait_for_timeout(500)
            page.screenshot(path=Path(shots)/(name+('-before' if before else '-after')+'.png'))

    def saved():
        return page.evaluate("JSON.parse(localStorage.getItem('yeoljeon-alexander')).battle")

    def finish(selector):
        selector.click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()

    resume()
    if not before:
        opt=settings()
        expect(opt).not_to_be_checked()
        expect(page.locator('.cover-auto:visible')).to_contain_text('5턴부터')
        opt.check()
        assert saved()['autoCover']
        if page.locator('#field-report').is_visible():
            page.locator('#field-report form button').click()
    command()
    buttons=page.locator('#command button')
    capture('infantry')
    finish(buttons.filter(has_text='대기'))
    if not before:
        assert saved()['units'][0]['guarding']
    resume()
    command()
    buttons.filter(has_text='공격').first.click()
    note=page.locator('#command p')
    expect(note).to_contain_text('반격 피해')
    if not before:
        expect(note).to_contain_text('엄호 −10%')
        expect(note).to_contain_text('공격 후 적 사거리 안')
    capture('cavalry')
    damage=int(re.search(r'반격 피해 (\d+)',note.inner_text())[1])
    buttons.filter(has_text='뒤로').click()
    assert saved()['units'][1]['troops']==3000
    buttons.filter(has_text='공격').first.click()
    finish(page.locator('#command button.primary'))
    assert saved()['units'][1]['troops']==3000-damage, damage

    resume(fixtures[1])
    command()
    buttons.filter(has_text='공격').first.click()
    if not before:
        expect(note).to_contain_text('관통 30%')
    capture('spear')
    splash=int(re.findall(r'−(\d+)',note.inner_text())[1])
    finish(page.locator('#command button.primary'))
    assert saved()['units'][5]['troops']==3000-splash
    if not before and width==390:
        # 가장 가까운 니카노르를 이동 봉쇄해 대기시키고, 첫 행동 직후 다시 직접 지휘한다.
        for turn in (4,5):
            trial=json.loads(json.dumps(fixtures[0]))
            trial['battle']['turn']=turn
            guard,horse=trial['battle']['units'][:2]
            guard.update(bound=True,tactics={})
            horse.update(acted=True,movedFrom=None)
            resume(trial)
            page.get_by_text('자동 전투',exact=True).first.click()
            page.get_by_text('자동 전투 멈추기',exact=True).first.click()
            page.get_by_text('자동 전투',exact=True).first.wait_for()
            current=saved()
            foot=current['units'][0]
            assert current['turn']==turn and current['autoCover'] and foot['acted']
            assert foot['guarding']==(turn>=5),foot
            print('PASS 자동 엄호',turn,'턴',foot['guarding'],flush=True)
        resume(fixtures[2], 'yeoljeon-yiseonggye')
        opt=settings()
        expect(opt).to_be_checked()
        opt.uncheck()
        resume(fixtures[0])
        expect(settings()).not_to_be_checked()
    assert not errors,errors
    print('PASS',width,'B4' if before else 'B5','반격',damage,'관통',splash,flush=True)


ThreadingHTTPServer.request_queue_size=128
with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
    server.previous=None
    Thread(target=server.serve_forever,daemon=True).start()
    url=os.getenv('B5_URL',f'http://127.0.0.1:{server.server_port}/')
    browser=pw.chromium.launch(channel='chrome')
    # 비교 사진을 만들 때만 로컬에서 이전 커밋의 게임도 같은 배치로 연다.
    cases=[(390,False),(320,False),(1280,False)]
    if shots and not os.getenv('B5_URL'):
        cases.append((390,True))
    for width,before in cases:
        page=browser.new_page(viewport={'width':width,'height':760 if width==320 else 844},
            is_mobile=width<500,has_touch=width<500,service_workers='block')
        if before:
            server.previous=subprocess.check_output(['git','show','3cbfd6cf3357e672476b2fb1b09459c5f438a863:game.js'])
        try:
            check(page,url,width,before)
        except Exception:
            if shots:
                page.screenshot(path='dist/b5-error.png')
            raise
        page.close()
    browser.close()
    server.shutdown()
