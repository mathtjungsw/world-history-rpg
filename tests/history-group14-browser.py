"""격리된 Chrome에서 128~132편의 완독 해설·탐구·출전·이어서 하기를 확인한다.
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

    names={'hodong':'호동','haraldIII':'하랄 3세','khalid':'할리드 이븐 알왈리드','choiyeong':'최영','jiangwei':'강유'}
    fixtures=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      const fixtures={};
      const archives={hodong:[],haraldIII:[],khalid:[],choiyeong:['ep131x13','ep131x14'],jiangwei:['ep132x10','ep132x3']};
      for(const b of chronicles.slice(127,132)){
        const replay=(b.exercises??[]).map(s=>s.id).sort();
        if(replay.join(',')!==archives[b.id].join(','))throw Error(b.id+' 재현 목록 '+replay);
        fixtures[b.id]=Object.fromEntries(b.steps.filter(s=>s.battle).map(s=>[s.id,{
          turns:5,bonus:(s.battle.bonus??[]).map(({text})=>({text,done:true}))
        }]));
      }
      console.log(JSON.stringify(fixtures));
    """]))
    assert set(fixtures)==set(names)
    assert not fixtures['hodong']
    assert [len(fixtures[h]) for h in ['haraldIII','khalid','choiyeong','jiangwei']]==[15,41,23,17]
    fields={
        'haraldIII':('ep129x5','왕의 깃발이 오르다','후대 사가는 강과 습지 사이에서','20%','spear-1'),
        'khalid':('ep130x0','빈 언덕을 돌아서','우후드에서 메카 쪽 기병을','한 차례','archer-1'),
        'choiyeong':('ep131x12','입술에 꽂힌 화살','세 면이 험한 홍산의 외길에서','20%','archer-1'),
        'jiangwei':('ep132x14','길어지는 보급로','검각으로 오르려면 험한 길을','20%','spear-1'),
    }
    scenes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
      import {chronicles} from './data/chronicles.js';
      import {storyInquiries} from './data/history/inquiry-story.js';
      const acts={};
      for(const [hero,id] of [['choiyeong','ep131x13'],['hodong','ep128Other']]) {
        const b=chronicles.find(b=>b.id===hero);
        const i=b.steps.findIndex(s=>s.id===id);
        acts[id]={hero,lines:b.steps[i].lines.map(l=>l.text),next:b.steps[i+1].lines[0].text,
          question:storyInquiries[hero+'/'+id][0]};
      }
      acts.jiange=chronicles.find(b=>b.id==='jiangwei').steps.find(s=>s.id==='ep132x14').name;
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
        # 구판 홍산 전투는 본편에서, 강화 전투는 별도 재현에서 이어 간다.
        base=os.environ.get('CHECK_BASE_COMMIT','e21794a6429294fd12ed96531644b3928f8f24a4')
        if base and not version:
            def asset(name):
                return subprocess.check_output(['git','show',base+':'+name])
            html,game=asset('index.html'),asset('game.js')
            for hero,step in [('choiyeong','ep131x12'),('choiyeong','ep131x13')]:
                page.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
                page.route('**/game.js*',lambda r:r.fulfill(body=game,content_type='text/javascript; charset=utf-8'))
                seed(hero,step)
                click('이어서 하기')
                page.locator('#muster-suggest').click()
                if step=='ep131x12':
                    capture('before')
                page.locator('#muster-go').click()
                next_line.click()
                page.locator('#overview').wait_for()
                if step=='ep131x12':
                    capture('beforeField')
                    page.locator('#overview').click()
                    expect(page.locator('#field-map')).to_be_visible()
                    capture('beforeMap')
                    page.go_back()
                    expect(page.locator('#field-map')).not_to_be_visible()
                else:
                    capture('beforeGanghwa')
                save="id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle"
                previous=page.evaluate(save,hero)
                assert previous
                page.unroute_all()
                page.reload()
                click('이어서 하기')
                if step=='ep131x13':
                    expect(page.get_by_text('저장한 전투 이어하기',exact=True)).to_be_visible()
                    capture('replay')
                    click('저장한 전투 이어하기')
                page.locator('#overview').wait_for()
                assert previous==page.evaluate(save,hero),hero
                print('PASS previous',hero,step,flush=True)
        # 최영이 강화 건너편에서 지킨 곳과 호동의 혼인에 관한 이설을 읽는다.
        for sid,name in [('ep131x13','afterGanghwa'),('ep128Other','afterHodong')]:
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
            page.go_back()
            expect(page.locator('#inquiry')).not_to_be_visible()
            next_line.click()
            expect(page.locator('#line')).to_contain_text(scene['next'])
        seed('hodong','farewell',True)
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        expect(page.get_by_role('button',name='완독 해설')).to_be_visible()
        assert page.evaluate("()=>JSON.parse(localStorage.getItem('yeoljeon-hodong')).step==='end'")
        print('PASS story to completion',flush=True)
        for hero,(w,h) in zip(names,[(390,844),(320,660),(844,390),(390,844),(360,740)]):
            resize(w,h)
            seed(hero,'end',True)
            click('장수 도감')
            click(names[hero])
            page.locator('.life-open').click()
            before=snapshot()
            read_card(hero)
            assert before==snapshot()
            expect(page.locator('.life-open')).to_be_visible()
        # 강유가 검각을 지키는 동안 성도에서 일어난 일과 두 해석을 복습한 뒤 저장을 대조한다.
        resize(390,844)
        seed('jiangwei','farewell',True)
        page.locator('.pick').filter(has_text='강유').first.click()
        click('지난 장 복습')
        review=page.locator('#review')
        expect(review).to_be_visible()
        before=snapshot()
        review.locator('.review-list [data-step="ep132x14"]').click()
        expect(review.locator('h3')).to_have_text(scenes['jiange'])
        expect(review.locator('.review-history')).to_contain_text('종회는 검각을 뚫지 못했고')
        expect(review.locator('.review-history')).to_contain_text('성도에서는 유선이 등애에게 항복했다')
        capture('jiangweiReview')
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
        seed('jiangwei','farewell',True)
        page.locator('.pick').filter(has_text='강유').first.click()
        click('이어서 하기')
        for _ in range(3):
            next_line.click()
        page.get_by_role('button',name='완독 해설').click()
        read_card('jiangwei')
        print('PASS ending, album and back',flush=True)
        resize(390,844)
        for hero,(step,title,event,effect,target) in fields.items():
            seed(hero,step,party=parties[hero])
            click('이어서 하기')
            guide=page.locator('.equipment-guide')
            if guide.count():
                guide.locator('summary').click()
                guide.locator('canvas').first.wait_for()
                assert guide.locator('figure strong').count()>=2
                if hero=='choiyeong':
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
            assert phase['turn']==2 and phase['active']==[target] and phase['total']==1,(hero,phase)
            initial=next(u for u in before['units'] if u['id']==target)
            affected=next(u for u in current['units'] if u['id']==target)
            if hero=='haraldIII':
                # 첫 턴에 반격으로 입은 피해가 있더라도 최대 병력의 20%는 빠져야 한다.
                assert affected['troops']<=max(1,initial['troops']-int(initial['maxTroops']*.2+.5))
            elif hero in ['choiyeong','jiangwei']:
                for stat in ['attack','defense']:
                    assert affected[stat]==int(initial[stat]*.8+.5),(stat,initial[stat],affected[stat])
            else:
                assert affected['confused'],hero
            page.reload()
            click('이어서 하기')
            page.locator('#overview').wait_for()
            assert current==page.evaluate("id=>JSON.parse(localStorage.getItem('yeoljeon-'+id)).battle",hero)
            print('PASS turn 2',hero,step,flush=True)
        print('PASS equipment, field and reload',flush=True)
        for hero,(step,*_) in fields.items():
            seed(hero,step,after=True)
            click('이어서 하기')
            page.locator('#story:visible').wait_for()
            page.locator('#inquiry-open').click()
            page.locator('#inquiry-options button').first.click()
            expect(page.locator('#inquiry-feedback')).to_be_visible()
            capture(hero+'After')
        assert not errors,errors
        print('PASS 128-132',version or 'local',flush=True)
    except Exception:
        capture('error')
        print('errors',errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        browser.close()
        server.shutdown()
