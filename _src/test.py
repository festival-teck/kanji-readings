import json,re,os
from playwright.sync_api import sync_playwright
B="http://localhost:8777"
pages=["/","/guide/which-reading/","/guide/dates/","/guide/sound-changes/","/guide/counters/","/guide/special-readings/","/sources/","/privacy/","/404.html"]+[re.sub(r'.*/(kanji/[^/]+)/index.html',r'/\1/',f) for f in os.popen("ls /home/claude/kanji-readings/kanji/*/index.html").read().split()]
errs=[];bad=[]
with sync_playwright() as p:
    br=p.chromium.launch()
    for w,h in((1280,900),(390,800)):
        for scheme in("light","dark"):
            ctx=br.new_context(viewport={"width":w,"height":h},color_scheme=scheme)
            pg=ctx.new_page()
            pg.on("pageerror",lambda e:errs.append(str(e)))
            pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith(B) else r.abort())
            for u in pages:
                pg.goto(B+u);pg.wait_for_timeout(250)
                if pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"):bad.append((w,scheme,u,"hscroll"))
                if u.startswith("/kanji/") and w==1280 and scheme=="light":
                    n=pg.locator("#examples .ex").count()
                    ch=pg.locator("#chOpts button").count()
                    if n<5:bad.append((u,"examples",n))
                    # challenge: click first option through a few questions
                    for _ in range(3):
                        b=pg.locator("#chOpts button")
                        if b.count()==0:break
                        b.first.click();pg.wait_for_timeout(80)
                        nx=pg.locator("#chNext")
                        if nx.count() and nx.is_visible():nx.click()
            ctx.close()
    # links
    ctx=br.new_context();pg=ctx.new_page();seen=set()
    for u in pages:
        pg.goto(B+u)
        for h in pg.eval_on_selector_all("a[href]","e=>e.map(a=>a.getAttribute('href'))"):
            if h.startswith("/") and h not in seen:
                seen.add(h);r=pg.request.get(B+h.split("#")[0])
                if r.status!=200:bad.append(("link",u,h,r.status))
    br.close()
print("errs",errs);print("bad",bad)
