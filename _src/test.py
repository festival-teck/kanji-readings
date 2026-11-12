import json, re, os
from playwright.sync_api import sync_playwright
M=json.load(open("_meta.json")); SL=M["slug"]; meta=M["meta"]
B="http://localhost:8765"; DIST="dist"; S="/tmp/claude-0/-home-claude/6e60c4e5-bcd8-5742-98e6-7c25a5dcf0a6/scratchpad/"
errs=[];prob=[]
def play_quiz(pg,tag):
    for g in range(30):
        st=pg.evaluate("()=>{const q=qs[qi];return q?{ans:q.ans,opts:[...document.querySelectorAll('#card .opts button')].map(x=>x.dataset.v)}:null}")
        if not st:break
        if len(set(st['opts']))!=len(st['opts']) or st['ans'] not in st['opts']:prob.append(f"quiz opts {tag} {st}")
        pg.click(f"#card .opts button[data-v='{st['ans']}']");pg.click("#nextBtn")
    sc=pg.evaluate("()=>({score,n:qs.length})")
    if sc['score']!=sc['n']:prob.append(f"quiz score {tag} {sc}")
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={"width":1280,"height":900}); pg.on("pageerror",lambda e:errs.append(str(e)))
    # home
    pg.goto(B+"/"); 
    for m in ["all","sp"]:
        pg.click(f"#m-{m}"); play_quiz(pg,"home-"+m)
    for mode in ["easy","hard","vhard"]:
        pg.click("#mode-"+mode)
        keys=pg.evaluate("(m)=>['mix',...(m==='vhard'?VHARD.map(v=>v.k):KANJI_KEYS)]",mode)
        for key in keys:
            pg.click(f"#chalTabs [data-k='{key}']")
            for g in range(40):
                st=pg.evaluate("()=>({done:ci>=chItems.length,r:ci<chItems.length?chItems[ci].r:null})")
                if st['done']:break
                pg.click(f"#chOpts button[data-v='{st['r']}']")
            sc=pg.evaluate("()=>({cs,n:chItems.length})")
            if sc['cs']!=sc['n']:prob.append(f"chal {mode}/{key} {sc}")
    # share url
    sh=pg.evaluate("()=>decodeURIComponent(document.querySelector('#shareX').href)")
    print("share:",sh[:200].replace("\n"," "))
    # each kanji page
    for m in meta:
        u=f"/kanji/{SL[m['id']]}/"; pg.goto(B+u)
        h1=pg.evaluate("document.querySelectorAll('h1').length")
        if h1!=1:prob.append(f"h1 count {u} {h1}")
        n=pg.evaluate("()=>K.find(x=>x.id===PAGE.kanji).on.length+K.find(x=>x.id===PAGE.kanji).kun.length")
        if n!=m['n']:prob.append(f"n mismatch {u}")
        if f"{m['n']} readings" not in pg.inner_text("h1"):prob.append(f"h1 text {u}: {pg.inner_text('h1')}")
        play_quiz(pg,u)
        # challenge round on this page
        for g in range(40):
            st=pg.evaluate("()=>({done:ci>=chItems.length,r:ci<chItems.length?chItems[ci].r:null})")
            if st['done']:break
            pg.click(f"#chOpts button[data-v='{st['r']}']")
        sc=pg.evaluate("()=>({cs,n:chItems.length})")
        if sc['cs']!=sc['n']:prob.append(f"chal page {u} {sc}")
        cur=pg.get_attribute("#index a[aria-current='page']","href")
        if cur!=u:prob.append(f"aria-current {u} {cur}")
    # layout
    for w,sch in [(1280,"light"),(390,"dark"),(360,"light")]:
        c=b.new_context(viewport={"width":w,"height":900},color_scheme=sch);q=c.new_page();q.on("pageerror",lambda e:errs.append(str(e)))
        for u in ["/","/kanji/sei-life/","/kanji/kaku-corner/","/privacy/"]:
            q.goto(B+u);q.wait_for_timeout(250)
            o=q.evaluate("()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,wide:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest('.tbl-wrap')).slice(0,3).map(e=>e.tagName+'.'+e.className)})")
            if o['sw']>o['iw'] or o['wide']:prob.append(f"overflow {w} {u} {o}")
            if u in ("/","/kanji/sei-life/") : q.screenshot(path=S+f"dist-{u.strip('/').replace('/','_') or 'home'}-{w}-{sch}.png",full_page=True)
        c.close()
    b.close()
# static checks: links, sitemap
files={}
for r,_,fs in os.walk(DIST):
    for f in fs:
        if f.endswith(".html"):files[os.path.join(r,f)]=open(os.path.join(r,f),encoding="utf8").read()
for f,t in files.items():
    for h in re.findall(r'href="(/[^"#?]*)"',t):
        p=DIST+h; 
        if h.endswith("/"):p+="index.html"
        if not os.path.exists(p):prob.append(f"broken link {f} -> {h}")
    if "<title>" not in t:prob.append("no title "+f)
    if f.endswith("index.html") and "kanji/" in f and 'class="sheet-title"' not in t:prob.append("no prerendered sheet "+f)
for u in re.findall(r"<loc>(.*?)</loc>",open(DIST+"/sitemap.xml").read()):
    p=DIST+u.replace(M["site"],"");p+= "index.html" if p.endswith("/") else ""
    if not os.path.exists(p):prob.append("sitemap missing "+u)
print(json.dumps({"problems":prob,"errs":errs},ensure_ascii=False,indent=1))
