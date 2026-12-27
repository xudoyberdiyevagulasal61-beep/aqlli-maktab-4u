# From repository root, with Playwright Chromium installed
import threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 browser=p.chromium.launch()
 page=browser.new_page()
 page.set_default_timeout(4000)
 errors=[]
 page.on("pageerror",lambda error:errors.append(str(error)))
 page.route('https://**/*',lambda route:route.abort())
 page.goto(f'http://127.0.0.1:{server.server_port}/')
 for width in (320,390,768,1366):
  page.set_viewport_size({'width':width,'height':800})
  for lang in range(3):
   page.evaluate('n=>language(n)',lang)
   assert page.locator('.catalog6 button').count()==12
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   for i in range(12):
    page.locator('.catalog6 button').nth(i).click()
    page.wait_for_selector('#panel')
    page.evaluate('home52()')
   for i in range(19):
    page.evaluate('i=>show(i)',i)
    page.wait_for_selector('#panel')
    page.evaluate('home52()')
   for i in range(4):
    page.locator('.tabs6 button').last.click()
    page.locator('.catalog6 button').nth(i).click()
    page.wait_for_selector('#panel')
    page.evaluate('home52()')
   for i in range(9):
    page.locator('.hub6 button').nth(i).click()
    page.wait_for_selector('#panel')
    page.evaluate('home52()')
 page.locator('.short6 button').first.click()
 assert page.locator('#panel audio').count()==5
 page.evaluate("async()=>{for(const a of document.querySelectorAll('#panel audio')){await a.play();a.pause()}}")
 assert not errors,errors
 browser.close()
server.shutdown()
