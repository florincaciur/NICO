from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
from playwright.sync_api import sync_playwright, expect


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


registry = json.loads(Path('qa/editorial-2026-12-05/registru-intrebari.json').read_text(encoding='utf-8'))
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory='NICO'))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/'
templates = [file for file in Path('NICO').glob('*.html') if 'class="article-toc"' in file.read_text(encoding='utf-8')]
checks = 0
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        for width in (390, 1440):
            page = browser.new_page(java_script_enabled=False, viewport={'width': width, 'height': 900}, reduced_motion='reduce')
            for file in templates:
                page.goto(base + file.name)
                expect(page.locator('.article-toc')).to_be_visible()
                link = page.locator('.article-toc a[href^="#"]').first
                href = link.get_attribute('href')
                link.focus()
                expect(link).to_be_focused()
                link.press('Enter')
                expect(page).to_have_url(base + file.name + href)
                target = page.locator(href)
                assert target.bounding_box()['y'] >= page.locator('.site-header').bounding_box()['height'] - 1
                expect(target.locator('h2')).to_be_in_viewport()
                checks += 1
            page.goto(base + 'intrebari-psihoterapie.html')
            for row in [r for r in registry if r['state'] == 'implementat']:
                href = row['url'] + '#' + row['anchor']
                assert page.locator(f'main a[href="{href}"]').count() == 1, href
            page.close()
        browser.close()
    print(f'PASS: {checks} keyboard TOC navigations without JavaScript; all implemented questions linked once in the hub at mobile and desktop widths.')
finally:
    server.shutdown()
