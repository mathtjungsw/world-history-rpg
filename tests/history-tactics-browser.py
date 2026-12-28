"""격리된 Chrome에서 전체 지도 조작과 전술 사건, 재접속을 확인한다."""
import os
import json
import subprocess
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
        except (ConnectionResetError, BrokenPipeError):
            pass


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(25000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    page.goto(url)
    if version:
        assert version in page.content()
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    fixtures = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
        import { chronicles } from './data/chronicles.js';
        import { officers } from './data/officers.js';
        import { joinedRoster } from './src/battle/muster.js';
        import { createBattle } from './src/battle/state.js';
        import { startEvents } from './src/battle/events.js';
        function fixture(hero,step,turn=1,old=false) {
          const now = chronicles.find(b=>b.id===hero).steps.find(s=>s.id===step).battle;
          const data = old ? now.priorField : now;
          const roster = joinedRoster(data,officers,{});
          const battle=createBattle(data,officers,roster);
          for(let i=1;i<=turn;i++) {battle.turn=i;startEvents(battle,data)}
          return {hero,step,introduced:step,roster,battle,records:{},version:1,savedAt:Date.now()};
        }
        console.log(JSON.stringify([
          fixture('napoleon','fortAlexandria'),fixture('zhangliao','ep120x8'),
          fixture('richard','arsufPatience'),fixture('wellington','badajozBreach'),
          fixture('napoleon','guard',4),fixture('napoleon','fortAlexandria',1,true),
          fixture('lishimin','hulao',2),fixture('yuefei','xiangyangRiver',2)
        ]))
    """]))
    def capture(name):
        path = os.environ.get('STORY_SCREENSHOTS')
        if path:
            Path(path).mkdir(parents=True,exist_ok=True)
            page.wait_for_timeout(250)
            page.screenshot(path=Path(path)/(name+'.png'))

    def resize(w,h):
        page.set_viewport_size(dict(width=w,height=h))
        page.wait_for_function("()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'")

    def load(index):
        page.evaluate("""({hero,...data})=>{
           localStorage.clear();
           localStorage.setItem('yeoljeon-battle-controls', JSON.stringify({manual:4,automatic:4}));
           localStorage.setItem('yeoljeon-'+hero,JSON.stringify(data));
        }""",fixtures[index])
        resume()

    def resume():
        page.reload()
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.get_by_text('자동 전투',exact=True).first.wait_for()

    def state(index):
        return page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",fixtures[index]['hero'])

    diagram=page.locator('#field-map')
    show=page.locator('#overview')
    def overview(index,shot=''):
        before=state(index)
        show.click()
        expect(diagram).to_be_visible()
        canvas=diagram.locator('canvas')
        assert page.locator('#tactics').evaluate("e=>e.scrollWidth<=e.clientWidth+1")
        assert canvas.evaluate("""e=>{
           const box=e.getBoundingClientRect();
           return box.top>=0 && box.left>=0 && box.bottom<=innerHeight+1 && box.right<=innerWidth+1 &&
             Math.abs(box.width/box.height - e.width/e.height)<.05 && e.width>0 && e.height>0
        }""")
        if shot:
            capture(shot)
        box=canvas.bounding_box()
        page.mouse.click(box['x']+box['width']-3,box['y']+box['height']-3)
        expect(diagram).not_to_be_visible()
        assert state(index)==before
        show.click()
        diagram.locator('.map-hero').click()
        assert state(index)==before

    def report(title,shot):
        page.locator('#report').click()
        card=page.locator('#field-report .phase-report')
        expect(card).to_be_visible()
        expect(card).to_contain_text(title)
        expect(card.locator('strong')).to_contain_text('게임 속 효과')
        expect(page.locator('#field-report .unit-card strong')).not_to_have_text('')
        assert card.locator('a').get_attribute('href').startswith('https://')
        assert card.evaluate("e=>e.scrollWidth<=e.clientWidth+1")
        capture(shot)
        page.locator('#field-report form button').click()

    try:
        load(0)
        for w,h in [(320,660),(360,740),(390,844),(568,320),(844,390),(1280,840)]:
            resize(w,h)
            if w==320:
                page.locator('#zoom-out').click()
                capture('small')
            overview(0,{320:'fit',390:'siege',844:'wide'}.get(w,''))
        resize(390,844)
        print('PASS map sizes',flush=True)
        load(1)
        before=state(1)
        show.click()
        page.go_back()
        expect(diagram).not_to_be_visible()
        assert state(1)==before
        show.click()
        expect(diagram.locator('.map-key')).to_contain_text('다음')
        capture('return')
        diagram.locator('.map-goal').click()
        assert state(1)==before
        load(3)
        overview(3,'breach')
        load(5)
        assert not state(5).get('siege') and not state(5).get('fieldVersion')
        load(4)
        report('능선에서 일어선 근위대','guard')
        load(6)
        report('사수 건너의 전초전','river')
        load(7)
        report('강가에는 창','flank')
        print('PASS saved phases',flush=True)
        load(2)
        page.get_by_text('다음 부대',exact=False).first.click()
        page.get_by_text('대기',exact=True).first.click()
        page.get_by_text('턴 종료',exact=True).first.click()
        page.get_by_text('턴 종료',exact=True).first.click()
        nxt=page.locator('#next')
        nxt.wait_for(timeout=40000)
        capture('story')
        for _ in range(3):
            nxt.click()
        show.wait_for()
        expect(show).to_be_enabled()
        report('등 뒤로 쏟아지는 화살','arrow')
        recorded=state(2)
        assert recorded['phase']['turn']==2
        resume()
        restored=state(2)
        assert restored['phase']==recorded['phase']
        assert [u['troops'] for u in restored['units']]==[u['troops'] for u in recorded['units']]
        assert not errors,errors
        print('PASS H14',version or 'local')
    except Exception:
        capture('error')
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
