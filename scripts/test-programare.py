"""Run from repo root with Python, playwright and Chrome. No booking is sent."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from pathlib import Path
from playwright.sync_api import expect, sync_playwright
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
    widths = [320, 360, 390, 681, 768, 960, 1024, 1121, 1440, 1920]
    for width in widths:
        page.set_viewport_size({"width":width,"height":850})
        for path in sorted(Path("NICO").glob("*.html")):
            page.goto(base+path.name)
            delta=page.evaluate("document.documentElement.scrollWidth-innerWidth")
            if delta>1: errors.append((path.name,width,delta))
            clipped_text = page.evaluate("""() => {
                const clipped = [];
                const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                while (walker.nextNode()) {
                    const node = walker.currentNode;
                    const parent = node.parentElement;
                    if (!node.textContent.trim() || !parent.closest('main,footer') ||
                        parent.closest('svg,script,style,select,template,noscript,[hidden]') ||
                        (parent.closest('details:not([open])') && !parent.closest('summary'))) continue;
                    const range = document.createRange();
                    range.selectNodeContents(node);
                    if ([...range.getClientRects()].some(r =>
                        r.width > 0 && (r.left < -1 || r.right > innerWidth + 1))) {
                        clipped.push(node.textContent.trim().slice(0, 70));
                    }
                }
                return clipped;
            }""")
            assert not clipped_text, (path.name, width, clipped_text)
            if path.stem in ("despre", "confidentialitate"):
                elements = page.locator(".process-steps article" if path.stem == "despre" else "h1")
                assert elements.count() == (4 if path.stem == "despre" else 1)
                # Hidden overflow can mask clipped words in the document-width check.
                assert elements.evaluate_all("""items => items.every(item => {
                    const range = document.createRange();
                    range.selectNodeContents(item);
                    return [item.getBoundingClientRect(), ...range.getClientRects()]
                        .every(r => r.left >= -1 && r.right <= innerWidth + 1);
                })"""), (path.name, width)
            if width <= 768 and page.locator(".floating-contact").count():
                assert page.locator(".floating-contact").evaluate("e => getComputedStyle(e).position") == "static"
            if "--screens" in sys.argv and width==390 and path.stem in ("contact","index","psihoterapie-online"):
                page.screenshot(path="_"+path.stem+".png")
    toggle = page.locator(".menu-toggle")
    for width, height in [(667, 375), (844, 390)]:
        page.set_viewport_size({"width": width, "height": height})
        page.goto(base)
        page.evaluate("window.scrollTo(0, 900)")
        toggle.click()
        expect(toggle).to_have_attribute("aria-label", "Închide meniul")
        page.keyboard.press("Tab")
        expect(page.locator(".main-nav a").first).to_be_focused()
        page.keyboard.press("Shift+Tab")
        expect(toggle).to_be_focused()
        page.locator(".nav-cta").focus()
        expect(page.locator(".nav-cta")).to_be_in_viewport(ratio=1)
        assert page.locator(".main-nav").evaluate("e => e.scrollTop > 0")
        page.keyboard.press("Escape")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(toggle).to_be_focused()
    page.set_viewport_size({"width": 1120, "height": 850})
    toggle.click()
    page.set_viewport_size({"width": 1121, "height": 850})
    expect(toggle).to_have_attribute("aria-expanded", "false")
    page.set_viewport_size({"width": 1120, "height": 850})
    expect(page.locator(".main-nav")).not_to_be_visible()
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(base + "contact.html")
    assert page.locator("[data-map-preview] iframe").count() == 0
    page.locator("[data-map-load]").click()
    expect(page.locator("[data-map-preview] iframe")).to_have_attribute(
        "src", "https://www.google.com/maps?q=47.680067%2C26.299387&z=17&output=embed")
    for guide, value in [("online", "online"), ("cbt-suceava", "la cabinet în Suceava")]:
        page.goto(base + "psihoterapie-" + guide + ".html")
        links = page.locator('main a[href*="#programare"]')
        assert links.count() == 2
        assert links.first.get_attribute("href") == links.last.get_attribute("href")
        links.first.click()
        expect(page.locator("#format")).to_have_value(value)
    page.goto(base + "contact.html?format=unknown#programare")
    expect(page.locator("#format")).to_have_value("")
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
    preview = page.locator("#preview")
    message = preview.inner_text()
    page.locator("summary").press("Enter")
    assert page.locator("#continua details").get_attribute("open") is not None
    expect(preview).to_have_text(message)
    # Playwright normally disables the back-forward cache. Exercise both restoration
    # of a live document and navigation Back with a freshly constructed document.
    restore = "window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:true}))"
    page.evaluate(restore)
    expect(preview).to_have_text(message)
    page.locator('#continua a[href="confidentialitate.html"]').click()
    page.go_back()
    if panel.is_visible():
        expect(preview).to_have_text(message)
    else:
        page.select_option("#format", "online")
        page.fill("#zi", "2026-12-07")
        page.select_option("#ora", "10:00")
        check.click()
    copy = page.locator('[value="copy"]')
    page.evaluate("""Object.defineProperty(navigator, 'clipboard', {configurable:true,
        value:{writeText:async text => { window.copied = text; }}})""")
    before_copy = page.url
    copy.click()
    expect(page.locator("#cerere [role=status]")).to_have_text("Mesaj copiat.")
    assert page.evaluate("window.copied") == message
    page.evaluate("() => { navigator.clipboard.writeText = async () => { throw Error('denied') }; }")
    copy.click()
    expect(page.locator("#cerere [role=status]")).to_contain_text("textul selectat")
    assert page.evaluate("getSelection().toString()") == message
    assert page.url == before_copy
    expect(preview).to_have_text(message)
    page.clock.set_fixed_time(datetime(2026,12,8,0,1,tzinfo=timezone.utc))
    page.evaluate(restore)
    expect(panel).not_to_be_visible()
    expect(page.locator("#zi")).to_be_focused()
    expect(page.locator("#zi-error")).to_contain_text("Data a trecut")
    page.clock.set_fixed_time(datetime(2026,12,4,8,30,tzinfo=timezone.utc))
    page.evaluate(restore)
    check.click()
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
    print(f"PASS: {len(widths) * len(list(Path('NICO').glob('*.html')))} page sizes, text bounds, "
          "menu, guides, history, clipboard, time zone, expired proposals, simulated channels and fallback.")
server.shutdown()
