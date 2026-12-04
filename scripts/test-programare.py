"""Run from repo root with Python, playwright and Chrome. No booking is sent."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from pathlib import Path
from playwright.sync_api import sync_playwright
from datetime import datetime, timezone
from urllib.parse import unquote
import sys

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory="NICO"))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page(timezone_id="America/Los_Angeles", reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) else route.fulfill(body="intercepted"))
    for width in [360,390,768,1024,1440]:
        page.set_viewport_size({"width":width,"height":850})
        for path in sorted(Path("NICO").glob("*.html")):
            page.goto(base+path.name)
            delta=page.evaluate("document.documentElement.scrollWidth-innerWidth")
            if delta>1: errors.append((path.name,width,delta))
            if "--screens" in sys.argv and width==390 and path.stem in ("contact","index","psihoterapie-online"):
                page.screenshot(path="_"+path.stem+".png")
    page.clock.set_fixed_time(datetime(2026,12,4,8,30,tzinfo=timezone.utc))
    page.goto(base+"contact.html#programare")
    check=page.locator("#cerere button[type=submit]")
    panel=page.locator("#continua")
    page.select_option("#format","online")
    page.select_option("#ora","10:00")
    assert page.get_attribute("#zi","min")=="2026-12-04"
    for date in ["","2026-12-03","2026-12-04","2026-12-05","2026-12-06"]:
        page.fill("#zi",date)
        check.click()
        assert not panel.is_visible()
    page.fill("#zi","2026-12-07")
    check.click()
    assert "online pe 07.12.2026" in panel.inner_text()
    page.select_option("#format",index=2)
    assert not panel.is_visible()
    check.click()
    page.clock.set_fixed_time(datetime(2026,12,7,8,1,tzinfo=timezone.utc))
    page.locator("[value=wa]").click()
    assert not panel.is_visible()
    page.select_option("#ora","19:00")
    check.click()
    page.locator("[value=wa]").click()
    page.wait_for_url("https://wa.me/**")
    assert "40726297306?text=" in page.url and "la cabinet în Suceava pe 07.12.2026, la 19:00" in unquote(page.url)
    # Test the mailto destination without opening a local mail client.
    source=Path("NICO/js/programare.js").read_text("utf8")
    page.route("**/programare.js*",lambda r:r.fulfill(content_type="text/javascript",body=source.replace("window.location.assign(", "window.mail = (")))
    page.goto(base+"contact.html")
    page.select_option("#format","online")
    page.fill("#zi","2026-12-08")
    page.select_option("#ora","08:00")
    check.click()
    page.locator("[value=email]").click()
    assert "online pe 08.12.2026" in unquote(page.evaluate("window.mail"))
    assert page.evaluate("window.mail").startswith("mailto:nicoletaamihaesi@yahoo.com?")
    fallback=browser.new_page(java_script_enabled=False, viewport={"width":390,"height":850})
    fallback.goto(base)
    assert fallback.locator("#faq-2").is_visible()
    assert fallback.locator(".nav-cta").is_visible()
    assert fallback.locator(".reveal").last.evaluate("e=>getComputedStyle(e).opacity")=="1"
    fallback.goto(base+"contact.html")
    assert not fallback.locator("#cerere").is_visible()
    assert fallback.locator("#programare a[href^=tel]").is_visible()
    browser.close()
    assert not errors, errors
    print("PASS: 60 page sizes, time zone, invalid and expired proposals, reset, both channels (simulated), fallback.")
server.shutdown()
