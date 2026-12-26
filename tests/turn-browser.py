"""저장 복원부터 2턴까지 실제 전투 화면 검사. 저장소 루트에서 Python Playwright와 Chrome으로 실행."""
import json
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


fixture = subprocess.check_output(["node", "--input-type=module", "-e", """
import {books,battles} from './tools/simulate.mjs';
import {createBattle} from './src/battle/state.js';
import {officers} from './data/officers.js';
const step=battles(books.find(b=>b.id==='thutmose')).find(s=>s.id==='brokenName');
const roster={thutmose:{level:30,exp:0}};
const battle=createBattle(step.battle,officers,roster);
console.log(JSON.stringify({version:1,step:step.id,battle,roster,records:{},savedAt:Date.now()}));
"""]).decode()

ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel="chrome")
    for auto in (True, False):
        page = browser.new_page(viewport={"width": 390, "height": 844}, service_workers="block")
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.add_init_script("localStorage.setItem('yeoljeon-thutmose'," + json.dumps(fixture) + ")")
        page.goto(f"http://127.0.0.1:{server.server_port}", wait_until="domcontentloaded")
        page.get_by_text("이어서 하기", exact=True).first.click()
        page.locator("#actions button").first.wait_for()
        for _ in range(5):
            if page.locator("#pace").inner_text() == "2배속":
                break
            page.locator("#pace").click()
        expect(page.locator("#pace")).to_have_text("2배속")
        if auto:
            page.get_by_text("자동 전투", exact=True).click()
        else:
            for _ in range(2):
                page.get_by_text("턴 종료", exact=True).click()
        for turn in ("1턴 · 적군 차례", "2턴 · 아군 차례"):
            expect(page.locator("#turn")).to_have_text(turn, timeout=60000)
        assert not errors, errors
        print("자동 전투" if auto else "턴 종료", "2턴 복귀 확인", flush=True)
        page.close()
    browser.close()
    server.shutdown()
