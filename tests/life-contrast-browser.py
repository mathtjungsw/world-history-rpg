"""장수 도감에서 완독 해설의 글자 대비, 줄바꿈과 열기·닫기를 확인한다."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
import shutil
import subprocess

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def luminance(rgb):
    def linear(v):
        v /= 255
        return v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return sum(linear(v) * w for v, w in zip(rgb, (.2126, .7152, .0722)))


# 완독된 두 열전을 격리한 브라우저에 준비한다. 실제 저장소를 건드리지 않는다.
books = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import {chronicles} from './data/chronicles.js';
console.log(JSON.stringify(['thutmose','deruyter'].map(id=>{
  const book=chronicles.find(b=>b.id===id);
  const records=Object.fromEntries(book.steps.filter(s=>s.battle).map(s=>[s.id,{
    turns:5,bonus:s.battle.bonus.map(({text})=>({text,done:true}))
  }]));
  return {name:book.name,id,key:book.saveKey,records};
})));
"""]))

with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),
                                 args=['--disable-gpu'])
    page = browser.new_page(is_mobile=True, has_touch=True, service_workers='block', reduced_motion='reduce',
                            viewport={'width':390, 'height':844})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.get_by_text('장수 도감', exact=True).first.wait_for()
    page.evaluate("""books=>{for(const {key,records} of books) {
      localStorage.setItem(key,JSON.stringify({version:1,step:'end',introduced:'end',battle:null,
        records,roster:{},savedAt:Date.now()}));
    }}""", books)
    page.reload()
    page.get_by_text('장수 도감', exact=True).first.click()
    for hero in books:
        page.get_by_text(hero['name'], exact=True).first.click()
        link = page.locator('#profile .life-open')
        expect(link).to_have_text('생애 연표 · 인물 관계 · 평가와 근거')
        for width, height in [(390,844), (320,568), (844,390), (1280,800)]:
            page.set_viewport_size({'width':width, 'height':height})
            link.evaluate("b=>b.scrollIntoView({block:'center'})")
            expect(link).to_be_in_viewport()
            if path := os.getenv('STORY_SCREENSHOTS'):
                Path(path).mkdir(parents=True, exist_ok=True)
                page.screenshot(path=Path(path)/f"{hero['id']}-{width}.png")
            fg, bg, fits = link.evaluate(r"""b=>{
              const s=getComputedStyle(b);
              const rgb=color=>color.match(/\d+/g).map(Number);
              return [rgb(s.color),rgb(s.backgroundColor),
                b.scrollWidth<=b.clientWidth && b.scrollHeight<=b.clientHeight && b.offsetHeight>=44];
            }""")
            assert len(fg) == len(bg) == 3
            light, dark = sorted(map(luminance, (fg, bg)), reverse=True)
            ratio = (light + .05) / (dark + .05)
            print(hero['id'], width, fg, bg, round(ratio,2), fits)
            assert ratio >= 4.5 and fits
            link.click()
            dialog = page.locator('.life-record[open]')
            expect(dialog.locator('h2')).to_have_text(hero['name'])
            for title in ['생애 연표','인물 관계','평가와 근거']:
                dialog.get_by_role('button', name=title, exact=True).click()
                expect(dialog.locator('section')).to_have_attribute('aria-label', title)
            dialog.get_by_role('button', name='닫기', exact=True).click()
            expect(link).to_be_visible()
        page.locator('#profile-close').click()
    assert not errors, errors
    browser.close()
    server.shutdown()
