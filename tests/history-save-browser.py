"""재도전과 재현 전투, 등록과 충돌 안내를 격리한 Chrome에서 확인한다."""
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (ConnectionResetError, BrokenPipeError):
            pass  # 새로고침할 때 진행 중인 그림 요청을 취소할 수 있다.


ThreadingHTTPServer.request_queue_size = 128
with ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(channel="chrome")
    context = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True,
                                  is_mobile=True, reduced_motion="reduce", service_workers="block")
    url = f"http://127.0.0.1:{server.server_port}"
    errors = []
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    body = page.locator("body")

    def click(text):
        page.get_by_text(text, exact=True).first.click()

    def replay(hero, step):
        page.evaluate("""([hero,step]) => {
          localStorage.clear();
          localStorage.setItem('yeoljeon-mine', JSON.stringify({version:1, officers:{[hero]:{level:1,exp:0}}}));
          localStorage.setItem('yeoljeon-battle-controls', JSON.stringify({manual:4,automatic:4}));
          localStorage.setItem('yeoljeon-'+hero+'-free', JSON.stringify({
            version:1, step, records:{}, roster:{}, battle:null, savedAt:Date.now()
          }));
        }""", [hero, step])
        page.reload()
        click("이어서 하기")

    def deploy():
        page.locator("#muster-suggest").click()
        page.locator("#muster-go").click()
        skip = page.locator("#story button:visible").filter(has_text="건너뛰기").first
        skip.or_(page.get_by_text("자동 전투", exact=True).first).first.wait_for()
        if skip.is_visible():
            skip.click()
        page.get_by_text("자동 전투", exact=True).first.wait_for()

    replay("ney", "ep165x11")
    deploy()
    click("자동 전투")
    result = page.locator("#result[open]")
    scene = page.locator("#story button:visible").filter(has_text="건너뛰기").first
    while not result.is_visible():
        scene.or_(result).first.wait_for(timeout=60000)
        if scene.is_visible():
            scene.click()
    expect(page.locator("#again")).to_have_text("다시 하기")
    page.locator("#again").click()
    deploy()
    click("자동 전투")
    page.wait_for_function("""() => {
      const battle = JSON.parse(localStorage.getItem('yeoljeon-ney-free')).battle;
      return battle?.units.some(u => u.side === battle.sides[0] && u.acted);
    }""")
    read = """() => JSON.parse(localStorage.getItem('yeoljeon-ney-free'))"""
    previous = page.evaluate(read)
    assert previous["mine"]["ney"]["level"] > 1
    page.reload()
    click("이어서 하기")
    page.get_by_text("자동 전투", exact=True).first.wait_for()
    resumed = page.evaluate(read)
    assert resumed["mine"] == previous["mine"]
    assert resumed["battle"]["start"] == previous["battle"]["start"]
    assert any(u.get("acted") for u in resumed["battle"]["units"])

    for hero, step, text, width, height in [
        ("jangbogo", "cheonghae", "청해진 앞바다", 390, 844),
        ("jangbogo", "convoy", "등불을 지나가는 배", 844, 390),
        ("shaka", "gqokli", "고클리 언덕", 1280, 800),
    ]:
        page.set_viewport_size({"width": width, "height": height})
        replay(hero, step)
        expect(page.locator("#muster")).to_contain_text(text)

    page.set_viewport_size({"width": 390, "height": 844})
    page.evaluate("""() => {
      localStorage.clear();
      localStorage.setItem('yeoljeon-kimjong', JSON.stringify({
        version:1,step:'end',records:{},battle:null,roster:{},savedAt:Date.now()
      }));
    }""")
    page.reload()
    click("장수 도감")
    expect(body).to_contain_text("도감 등록 1명")
    click("김종서")
    expect(body).to_contain_text("육진수비")

    replay("ney", "ep165x11")
    other = context.new_page()
    other.goto(url)
    other.evaluate("""() => localStorage.setItem('yeoljeon-ney-free', JSON.stringify({
      version:1, step:'list', records:{}, roster:{}, battle:null, savedAt:Date.now()
    }))""")
    deploy()
    expect(page.locator("#save-warning")).to_contain_text("다른 창")
    assert page.evaluate(read)["step"] == "list"
    page.locator("#save-warning").click()
    expect(body).to_contain_text("이전 진행으로 덮어쓰지 않았어요")
    expect(page.get_by_text("백업 파일 받기", exact=True)).to_be_visible()
    with page.expect_download() as event:
        click("백업 파일 받기")
    backup = json.loads(event.value.path().read_text(encoding="utf-8"))
    assert json.loads(backup["data"]["entries"]["yeoljeon-ney-free"])["battle"]["turn"] == 1
    assert other.evaluate(read)["step"] == "list"
    assert not errors, errors
    browser.close()
    server.shutdown()
    print("재도전·재현 3전·도감·두 창 저장 충돌 확인")
