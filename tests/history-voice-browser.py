"""Chrome의 격리된 임시 저장에서 H7 맥락, 대화록, 뒤로 가기와 원고를 확인한다."""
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
    voice = page.locator('#voice')
    source = page.locator('#source')
    dialog = page.locator('#story-log')
    close = dialog.get_by_text('닫기',exact=True)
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

    def fits():
        page.wait_for_function("""()=>document.documentElement.style.getPropertyValue('--app-height')===innerHeight+'px'""",
                               timeout=2500)
        assert page.evaluate("""()=>{
          const page=document.querySelector('#story-page'), btn=document.querySelector('#next');
          const b=btn.getBoundingClientRect(),v=document.querySelector('#voice');
          return document.documentElement.scrollWidth<=innerWidth && page.scrollWidth<=page.clientWidth+1 &&
            v.scrollWidth<=v.clientWidth+1 && b.right<=innerWidth+1 && b.bottom<=innerHeight+1;
        }""")

    start('liubang','xingyang',True)
    expect(voice).to_be_hidden()
    advance()
    expect(voice).to_have_text('회상 · 유방을 대신한 기신')
    expect(source).to_have_text('각색')
    expect(page.locator('#speaker-name')).to_have_text('기신')
    capture('memory')
    text = line.inner_text()
    voice.click()
    expect(dialog).to_be_visible()
    expect(dialog).to_contain_text('동문')
    expect(dialog).to_contain_text('게임을 위해')
    assert dialog.locator('a').get_attribute('href').endswith('卷008')
    capture('note')
    close.click()
    expect(line).to_have_text(text)
    advance()
    expect(voice).to_contain_text('독백')
    page.go_back()
    expect(voice).to_contain_text('회상')
    page.locator('#read-log').click()
    expect(dialog.locator('details')).to_have_count(1)
    dialog.locator('summary').click()
    expect(dialog.locator('.voice-note')).to_contain_text('기신')
    close.click()
    expect(line).to_have_text(text)
    page.reload()
    page.get_by_text('이어서 하기',exact=True).first.click()
    expect(position).to_contain_text('1 /')
    expect(voice).to_be_hidden()

    start('gimchunchu','ep115x0')
    advance()
    advance()
    expect(voice).to_contain_text('회상')
    expect(line).to_contain_text('예순 날')
    page.locator('#text-size').click()
    for w,h in [(320,568),(360,740),(390,844),(844,390),(1280,800)]:
        page.set_viewport_size(dict(width=w,height=h))
        fits()
        voice.click()
        expect(dialog).to_contain_text('김유신')
        expect(close).to_be_in_viewport()
        close.click()
        expect(position).to_contain_text('3 /')
    page.set_viewport_size(dict(width=390,height=844))
    advance()
    expect(voice).to_contain_text('독백')
    advance()
    expect(voice).to_be_hidden()
    assert not page.locator('#story').evaluate("e=>e.classList.contains('memory')")

    start('guanyu','beardLetter')
    advance()
    advance()
    expect(voice).to_contain_text('편지')
    expect(source).to_contain_text('기록')
    capture('letter')
    source.click()
    expect(dialog.locator('.voice-note')).to_contain_text('제갈량')
    close.click()

    start('liubang','jingsuo',True)
    advance()
    expect(voice).to_contain_text('전언')
    expect(page.locator('#speaker-name')).to_have_text('소하')
    capture('relay')
    start('caocao','chibi',True)
    advance()
    expect(voice).to_contain_text('현장')
    expect(source).to_have_text('각색')
    capture('chibi')
    page.locator('#skip').click()
    expect(page.locator('#chapter')).not_to_contain_text('전투 뒤')
    assert not errors, errors
    browser.close()
    server.shutdown()
    print('H7 표시 5종, 근거, 대화록, 뒤로 가기, 이어하기, 큰 글씨, 5개 화면 폭 확인',version or 'local')
