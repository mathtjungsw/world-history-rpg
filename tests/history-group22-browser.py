"""격리된 Chrome에서 73~77편의 완독 해설·탐구·출전·이어서 하기를 확인한다.
저장소 루트에서 실행하며 직전 배포본은 CHECK_BASE_COMMIT으로 바꾸고 빈 값으로 생략할 수 있다.
STORY_SCREENSHOTS에 저장할 경로를 지정하면 비교용 장면을 남긴다.
"""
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
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
            pass


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel='chrome', args=['--disable-gpu'])
    context = browser.new_context(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True,
                                  service_workers='block', reduced_motion='reduce')
    page = context.new_page()
    page.set_default_timeout(20000)
    page.set_default_navigation_timeout(45000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    page.goto(url)
    if version:
        assert version in page.content()
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    def resize(w,h):
        page.set_viewport_size(dict(width=w,height=h))

    names={"zhouyu":"주유","yeon":"연개소문","guiscard":"로베르트 기스카르","sunce":"손책","basilII":"바실리오스 2세"}
    fixtures=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      const fixtures={};
      for(const b of chronicles.slice(72,77)){
        const replay=(b.exercises??[]).map(s=>s.id).sort();
        if(replay.length)throw Error(b.id+' 재현 목록 '+replay);
        fixtures[b.id]=Object.fromEntries(b.steps.filter(s=>s.battle).map(s=>[s.id,{
          turns:s.battle.win.find(w=>w.type==='after')?.turn??5,bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
        }]));
      }
      console.log(JSON.stringify(fixtures));
    """]))
    assert set(fixtures)==set(names)
    assert [len(fixtures[h]) for h in names]==[20,2,30,25,29]
    fields={
        'zhouyu':('yiling','본진에 남은 능통','여몽은 능통','한 차례',['spear-1']),
        'yeon':('sasu','강가의 두 깃발','평양을 포위한','20%',['spear-1']),
        'guiscard':('dyrrhachium','본대에서 멀어진 도끼병','나비테스의 도끼병','20%',['infantry-2']),
        'sunce':('zeArrow','숲에서 돌아선 추격대','손책이 다쳤다는','한 차례',['spear-1']),
        'basilII':('kleidion','등 뒤의 함성','크시피아스가','20%',['infantry-1'])
    }
    scenes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {storyInquiries} from './data/history/inquiry-story.js';
      const acts={};
      for(const [hero,id] of [['zhouyu','zyReport'],['yeon','ygIce']]) {
        const b=chronicles.find(b=>b.id===hero);
        const i=b.steps.findIndex(s=>s.id===id);
        acts[id]={hero,lines:b.steps[i].lines.map(l=>l.text),next:b.steps[i+1].lines[0].text,
          question:storyInquiries[hero+'/'+id][0]};
      }
      acts.long=chronicles.find(b=>b.id==='zhouyu').steps.find(s=>s.id==='chibi').name;
      console.log(JSON.stringify(acts));
    """]))
    # 각 임무를 이긴 도전 직전의 누적 성장값으로 첫 턴을 넘긴다.
    parties=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {officers} from './data/officers.js';
      import {simulate} from './tools/simulate.mjs';
      import {joinedRoster} from './src/battle/muster.js';
      import {rosterOf} from './src/battle/growth.js';
      const targets=JSON.parse(process.argv[1]), result={};
      for (const b of chronicles.filter(book=>targets[book.id])) {
        let roster={};
        for (const {id,battle} of b.steps.filter(s=>s.battle)) {
          roster=joinedRoster(battle,officers,roster);
          for (let i=0;;i++) {
            if (i>40) throw Error(b.id+'/'+id+' 40패 초과');
            const {state}=simulate(battle,roster);
            if (state.result==='win' && id===targets[b.id]) result[b.id]=roster;
            roster={...roster,...rosterOf(state)};
            if (state.result==='win') break;
          }
          if (id===targets[b.id]) break;
        }
      }
      console.log(JSON.stringify(result));
    """,json.dumps({h:v[0] for h,v in fields.items()})]))
    for hero,(step,*_) in fields.items():
        assert step in fixtures[hero] and hero in parties,step

    def click(name):
        page.get_by_text(name,exact=True).first.click()

    def seed(hero,step,finished=False,after=False,party=None):
        page.evaluate("""([id,step,records,after,roster])=>{
            localStorage.clear();
            localStorage.setItem('yeoljeon-'+id,JSON.stringify({
               version:1,step,introduced:step,battle:null,records,roster,savedAt:Date.now(),
               ...(after?{aftermath:step}:{})
            }));
        }""",[hero,step,fixtures[hero] if finished else ({step:fixtures[hero][step]} if after else {}),after,party or {}])
        page.reload()
        page.get_by_text('장수 도감',exact=True).first.wait_for()

    def snapshot():
        return page.evaluate("()=>Object.fromEntries(Object.entries(localStorage).sort())")

    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ:
            path=Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(parents=True,exist_ok=True)
            page.wait_for_timeout(240)
            page.screenshot(path=path/(name+'.png'))

    dialog=page.locator('.life-record[open]')
    next_line=page.locator('#next')
    def read_card(hero):
        expect(dialog.locator('h2')).to_have_text(names[hero])
        for i,title in enumerate(['생애 연표','인물 관계','평가와 근거']):
            dialog.get_by_role('button',name=title).click()
            expect(dialog.locator('section')).to_have_attribute('aria-label',title)
            assert dialog.evaluate("""e=>{
              const box=e.getBoundingClientRect(),body=e.querySelector('section');
              return e.scrollWidth<=e.clientWidth+1 && body.scrollWidth<=body.clientWidth+1 &&
                box.left>=0 && box.right<=innerWidth+1 && box.top>=0 && box.bottom<=innerHeight+1 &&
                body.clientHeight>80;
            }""")
            if i==2:
                links=dialog.locator('a')
                assert links.count()>=2 and all(a.get_attribute('href').startswith('https://') for a in links.all())
            if page.viewport_size['width']<=900:
                capture(hero+str(i))
        dialog.locator('a').last.scroll_into_view_if_needed()
        expect(dialog.locator('a').last).to_be_in_viewport()
        page.go_back()
        expect(dialog).to_have_count(0)

    try:
        # 구판 이릉과 사수 전투를 원래 전장 그대로 이어 간다.
        base=os.environ.get('CHECK_BASE_COMMIT','346a248f92efa0239863d30b7e8ca830f67af609')
        if base:
            def asset(name):
                return subprocess.check_output(['git','show',base+':'+name])
            html,game=asset('index.html'),asset('game.js')
            for hero,step in [('zhouyu','yiling'),('yeon','sasu')]:
                page.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
                page.route('**/game.js*',lambda r:r.fulfill(body=game,content_type='text/javascript; charset=utf-8'))
                seed(hero,step)
                click('이어서 하기')
                page.locator('#muster-suggest').click()
                if step=='yiling':
                    capture('before')
                page.locator('#muster-go').click()
                next_line.click()
                page.locator('#overview').wait_for()
                if step=='yiling':
                    capture('beforeField')
                    page.locator('#overview').click()
                    expect(page.locator('#field-map')).to_be_visible()
                    capture('beforeMap')
                    page.go_back()
                    expect(page.locator('#field-map')).not_to_be_visible()
                else:
                    capture('beforeCamp')
                save="id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle"
                previous=page.evaluate(save,hero)
                assert previous
                page.unroute_all()
                page.reload()
                if version:
                    assert version in page.content()
                click('이어서 하기')
                page.locator('#overview').wait_for()
                assert previous==page.evaluate(save,hero),hero
                print('PASS previous',hero,step,flush=True)
        # 적벽의 화공과 압록강에서 남생이 겪은 일을 읽는다.
        for sid,name in [('zyReport','afterReport'),('ygIce','afterIce')]:
            scene=scenes[sid]
            hero=scene['hero']
            seed(hero,sid)
            page.locator('.pick').filter(has_text=names[hero]).first.click()
            expect(page.get_by_role('button',name='완독 해설')).to_have_count(0)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            for n,line in enumerate(scene['lines']):
                if n:
                    next_line.click()
                expect(page.locator('#line')).to_contain_text(line)
                if not n:
                    capture(name)
            page.locator('#inquiry-open').click()
            expect(page.locator('#inquiry')).to_contain_text(scene['question'])
            page.locator('#inquiry-options button').first.click()
            expect(page.locator('#inquiry-feedback')).to_be_visible()
            capture(sid+'Question')
            if sid=='zyReport':
                page.locator('#inquiry-evidence summary').click()
                links=page.locator('#inquiry-evidence a')
                expect(links).to_have_count(2)
                expect(links.first).to_contain_text('권54')
                expect(links.last).to_contain_text('무제기')
                assert len({a.get_attribute('href') for a in links.all()})==2
                capture('zyReportSources')
            page.go_back()
            expect(page.locator('#inquiry')).not_to_be_visible()
            next_line.click()
            expect(page.locator('#line')).to_contain_text(scene['next'])
        seed('zhouyu','farewell',True)
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        expect(page.get_by_role('button',name='완독 해설')).to_be_visible()
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-zhouyu')).step==='end'")
        print('PASS story to completion',flush=True)
        for hero,(w,h) in zip(names,[(390,844),(320,660),(844,390),(360,740),(390,844)]):
            resize(w,h)
            seed(hero,'end',True)
            click('장수 도감')
            click(names[hero])
            page.locator('.life-open').click()
            before=snapshot()
            read_card(hero)
            assert before==snapshot()
            expect(page.locator('.life-open')).to_be_visible()
        # 주유의 적벽 전투 기록을 복습한 뒤 저장을 대조한다.
        resize(390,844)
        seed('zhouyu','farewell',True)
        page.locator('.pick').filter(has_text=names['zhouyu']).first.click()
        click('지난 장 복습')
        review=page.locator('#review')
        expect(review).to_be_visible()
        before=snapshot()
        review.locator('.review-list [data-step="chibi"]').click()
        expect(review.locator('h3')).to_have_text(scenes['long'])
        expect(review.locator('.review-history')).to_contain_text('거센 바람을 탄 불이')
        expect(review.locator('.review-history')).to_contain_text('주유 등이 날랜 부대')
        capture('zhouyuReview')
        review.get_by_text('시기와 장소의 근거',exact=True).first.click()
        link=review.locator('.history-time a').first
        expect(link).to_be_visible()
        assert link.get_attribute('href').startswith('https://')
        review.get_by_text('시기와 장소의 근거',exact=True).first.click()
        review.get_by_text('역사 탐구 해설',exact=True).first.click()
        expect(review.locator('.review-interpretation')).to_have_count(2)
        page.go_back()
        expect(review.locator('.review-list')).to_be_visible()
        page.go_back()
        expect(review).to_have_count(0)
        assert before==snapshot()
        resize(1280,840)
        seed('zhouyu','farewell',True)
        page.locator('.pick').filter(has_text=names['zhouyu']).first.click()
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        page.get_by_role('button',name='완독 해설').click()
        read_card('zhouyu')
        print('PASS ending, album and back',flush=True)
        resize(390,844)
        for hero,(step,title,event,effect,targets) in fields.items():
            seed(hero,step,party=parties[hero])
            click('이어서 하기')
            guide=page.locator('.equipment-guide')
            if guide.count():
                guide.locator('summary').click()
                guide.locator('canvas').first.wait_for()
                assert guide.locator('figure strong').count()>=2
                if hero=='zhouyu':
                    guide.locator('p').first.scroll_into_view_if_needed()
                    capture('kit')
                guide.locator('summary').click()
            page.locator('#muster-suggest').click()
            capture(hero+'Muster')

            page.locator('#muster-go').click()
            next_line.click()
            page.locator('#overview').wait_for()
            capture(hero+'Field')

            page.locator('#overview').click()
            expect(page.locator('#field-map')).to_be_visible()
            capture(hero+'Map')

            page.go_back()
            expect(page.locator('#field-map')).not_to_be_visible()
            before=page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",hero)
            page.reload()
            click('이어서 하기')
            page.locator('#overview').wait_for()
            assert before==page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",hero)
            # 기본 수동 속도에서 두 번 바꿔 실제 전투 조작으로 네 배속에 들어간다.
            click('1배속')
            click('2배속')
            expect(page.get_by_text('4배속',exact=True)).to_be_visible()
            # 실제 첫 턴을 끝내고 각 장면의 설명과 저장된 대상, 전황 보고를 대조한다.
            click('턴 종료')
            click('턴 종료')
            next_line.wait_for(timeout=60000)
            expect(page.locator('#line')).to_contain_text(event)
            next_line.click()
            next_line.click()
            expect(page.locator('#line')).to_contain_text(effect)
            next_line.click()
            page.locator('#report').click()
            report=page.locator('#field-report .phase-report')
            expect(report.locator('h3')).to_have_text(title)
            expect(report).to_contain_text(event)
            expect(report).to_contain_text(effect)
            assert report.locator('a').get_attribute('href').startswith('https://')
            capture(hero+'Turn')
            page.locator('#field-report form button').click()
            page.locator('#overview').click()
            expect(page.locator('#field-map')).to_be_visible()
            capture(hero+'TurnMap')
            page.go_back()
            expect(page.locator('#field-map')).not_to_be_visible()
            current=page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",hero)
            phase=current['phase']
            assert phase['turn']==2 and sorted(phase['active'])==sorted(targets) and phase['total']==len(targets),(hero,phase)
            for target in targets:
                initial=next(u for u in before['units'] if u['id']==target)
                affected=next(u for u in current['units'] if u['id']==target)
                if effect=='한 차례':
                    assert affected['confused'],hero
                else:
                    for stat in ['attack','defense']:
                        assert affected[stat]==int(initial[stat]*.8+.5),(target,stat,initial[stat],affected[stat])
            page.reload()
            click('이어서 하기')
            page.locator('#overview').wait_for()
            assert current==page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",hero)
            print('PASS turn 2',hero,step,flush=True)
        # 적벽 화공 전 군선과 장비를 별도로 확인한다.
        seed('zhouyu','chibi')
        click('이어서 하기')
        guide=page.locator('.equipment-guide')
        guide.locator('summary').click()
        expect(guide).to_contain_text('누선')
        guide.locator('summary').click()
        page.locator('#muster-suggest').click()
        page.locator('#muster-go').click()
        next_line.click()
        page.locator('#overview').wait_for()
        capture('chibiShips')
        print('PASS equipment, field and reload',flush=True)
        for hero,step in [(h,v[0]) for h,v in fields.items()]+[('zhouyu','chibi')]:
            seed(hero,step,after=True)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            page.locator('#inquiry-open').click()
            page.locator('#inquiry-options button').first.click()
            expect(page.locator('#inquiry-feedback')).to_be_visible()
            capture('chibiAfter' if step=='chibi' else hero+'After')
            page.locator('#inquiry-evidence summary').click()
            expect(page.locator('#inquiry-evidence p')).to_have_count(2)
            if step=='chibi':
                links=page.locator('#inquiry-evidence a')
                expect(links).to_have_count(2)
                expect(links.first).to_contain_text('권54')
                expect(links.last).to_contain_text('무제기')
                capture('chibiSources')
            assert page.locator('#inquiry-evidence a').first.get_attribute('href').startswith('https://')
        assert not errors,errors
        print('PASS 73-77',version or 'local',flush=True)
    except Exception:
        capture('error')
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
