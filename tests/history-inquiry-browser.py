"""Chrome 임시 저장에서 역사 탐구와 원래 장면 복귀를 확인한다."""
import os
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
    page.set_default_timeout(20000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    version = os.environ.get('CHECK_PAGES_VERSION')
    url = ('https://mathtjungsw.github.io/world-history-rpg/?check='+version if version
           else f'http://127.0.0.1:{server.server_port}/')
    page.goto(url)
    if version:
        assert version in page.content()
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    position = page.locator('#position')
    line = page.locator('#line')
    next_line = page.locator('#next')

    def capture(name):
        if 'STORY_SCREENSHOTS' in os.environ:
            path = Path(os.environ['STORY_SCREENSHOTS'])
            path.mkdir(parents=True,exist_ok=True)
            page.wait_for_timeout(380)
            page.screenshot(path=path/(name+'.png'))

    def start(hero, step, after=False):
        page.evaluate("""({hero,step,after})=>{
          localStorage.clear();
          const records=after?{[step]:{turns:3,bonus:[]}}:{};
          localStorage.setItem('yeoljeon-'+hero,JSON.stringify({
            step,roster:{},records,version:1,battle:null,savedAt:Date.now(),aftermath:after?step:null
          }));
        }""", dict(hero=hero,step=step,after=after))
        page.reload()
        page.get_by_text('이어서 하기',exact=True).first.click()
        page.locator('#story:visible').wait_for()
        expect(position).to_contain_text('1 /')

    def advance():
        previous = position.inner_text()
        for _ in range(12):
            next_line.click()
            if position.inner_text()!=previous:
                return
        raise AssertionError('본문을 끝까지 읽어도 다음 대사가 열리지 않음')

    launch = page.locator('#inquiry-open')
    dialog = page.locator('#inquiry')
    close = dialog.get_by_text('이야기로 돌아가기', exact=True)
    options = dialog.locator('#inquiry-options button')
    feedback = dialog.locator('#inquiry-feedback')
    evidence = dialog.locator('details')

    def fits(w,h):
        page.set_viewport_size(dict(width=w,height=h))
        page.wait_for_function("""()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'""")
        assert page.locator('#talk-buttons').evaluate("""el=>[...el.children].filter(b=>!b.hidden).every(b=>{
          const r=b.getBoundingClientRect();
          return b.scrollWidth<=b.clientWidth+1 && r.left>=0 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1;
        })"""), (w,h)
        launch.click()
        expect(close).to_be_in_viewport()
        options.last.click()
        expect(feedback).to_contain_text('자료와 맞는 해석이에요')
        evidence.locator('summary').click()
        expect(evidence.locator('a')).to_be_in_viewport()
        assert dialog.evaluate("""el=>[el,...el.querySelectorAll('button,#inquiry-body,details')].every(n=>
          n.scrollWidth<=n.clientWidth+1)"""), (w,h)
        expect(close).to_be_in_viewport()
        close.click()

    def progress():
        return page.evaluate("()=>localStorage.getItem('yeoljeon-liubang')")

    start('liubang','xingyang',True)
    advance()
    capture('start')
    saved = progress()
    original = line.inner_text()
    launch.click()
    expect(dialog).to_contain_text('수레')
    expect(evidence).to_be_hidden()
    capture('question')
    options.first.click()
    expect(options.first).to_have_attribute('aria-pressed','true')
    expect(feedback).to_contain_text('다른 단서')
    expect(feedback).to_contain_text('2번')
    options.last.click()
    expect(options.first).to_have_attribute('aria-pressed','false')
    expect(feedback).to_contain_text('서문')
    capture('answer')
    evidence.locator('summary').click()
    expect(evidence).to_contain_text('주가와 종공')
    assert evidence.locator('a').get_attribute('href').endswith('/卷008')
    capture('evidence')
    page.go_back()
    expect(dialog).to_be_hidden()
    expect(position).to_contain_text('2 /')
    expect(line).to_have_text(original)
    assert progress()==saved
    page.locator('#text-size').click()
    for width,height in [(320,568),(360,740),(390,844),(844,390),(1280,800)]:
        fits(width,height)
    assert progress()==saved
    page.reload()
    page.get_by_text('이어서 하기',exact=True).first.click()
    launch.click()
    expect(evidence).to_be_hidden()
    expect(dialog.locator('[aria-pressed=true]')).to_have_count(0)
    close.click()
    page.locator('#skip').click()
    expect(launch).to_be_hidden()

    page.set_viewport_size(dict(width=390,height=844))
    start('gimchunchu','ep115x0')
    for _ in range(4):
        expect(launch).to_be_hidden()
        advance()
    expect(position).to_have_text('5 / 5')
    launch.click()
    options.last.click()
    evidence.locator('summary').click()
    expect(evidence).to_contain_text('삼국사기')
    expect(dialog).not_to_contain_text('역사 속 결과')
    capture('story')
    close.click()
    expect(position).to_have_text('5 / 5')
    page.go_back()
    expect(position).to_have_text('4 / 5')
    expect(launch).to_be_hidden()
    # 화용도는 본편 이야기와 별도 재현이 같은 ID를 쓴다. 본편의 마지막 대사에서 두 자료를 비교한다.
    start('guanyu','huarongBlade')
    for _ in range(3):
        expect(launch).to_be_hidden()
        advance()
    expect(position).to_have_text('4 / 4')
    launch.click()
    options.first.click()
    evidence.locator('summary').click()
    expect(evidence.locator('a')).to_have_count(2)
    expect(evidence).to_contain_text('연의')
    expect(evidence).to_contain_text('무제기')
    expect(dialog).not_to_contain_text('역사 속 결과')
    capture('novel')
    close.click()
    assert not errors, errors
    browser.close()
    server.shutdown()
    print('H8 두 해설과 근거, 5개 폭, 큰 글씨, 뒤로 가기, 저장 불변, 이어하기, 이야기 장면, 보충 자료 확인',version or 'local')
