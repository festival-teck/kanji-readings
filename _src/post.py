import json, os, re
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); WORK=os.environ.get("WORK","/tmp/kanji-build")
M=json.load(open(os.path.join(WORK,"_meta.json"))); SLUG=M["slug"]; meta=M["meta"]; SITE=M["site"]
DIST=os.environ.get("DIST",os.path.dirname(HERE)); BASE="http://localhost:"+os.environ.get("PORT","8765")
errs=[]
def inject(path_file, url, with_sheet):
    pg.goto(BASE+url, wait_until="domcontentloaded"); pg.wait_for_timeout(300)
    idx=pg.inner_html("#index")
    f=os.path.join(DIST,path_file); t=open(f,encoding="utf8").read()
    t=t.replace('<nav class="index" id="index" aria-label="All kanji"></nav>',f'<nav class="index" id="index" aria-label="All kanji">{idx}</nav>',1)
    if with_sheet:
        sh=pg.inner_html("#sheet")
        t=t.replace('aria-label="Readings for the selected kanji"></section>','aria-label="Readings for the selected kanji">'+sh+'</section>',1)
        ex=pg.inner_html("#examples")
        t=t.replace('<section class="examples" id="examples" aria-label="Example sentences"></section>','<section class="examples" id="examples" aria-label="Example sentences">'+ex+'</section>',1)
    open(f,"w",encoding="utf8").write(t)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1280,"height":900})
    pg.on("pageerror",lambda e:errs.append(str(e)))
    inject("index.html","/",False)
    for m in meta:
        sl=SLUG[m["id"]]; inject(f"kanji/{sl}/index.html",f"/kanji/{sl}/",True)
    # ---- OG images
    os.makedirs(DIST+"/og",exist_ok=True)
    def og(name,big,line1,line2):
        html=f'''<html><body style="margin:0;width:1200px;height:630px;background:#f7f8f6;font-family:system-ui,'Noto Sans CJK JP','Hiragino Sans',sans-serif;color:#1d2433;display:flex;overflow:hidden">
<div style="width:430px;background:#fff;border-right:2px solid #dde2e8;display:flex;align-items:center;justify-content:center;font-size:{300 if len(big)==1 else 150}px;font-family:'KleeOG','Klee One','Noto Sans CJK JP',sans-serif;font-weight:600;color:#b8452f">{big}</div>
<div style="flex:1;padding:70px 64px;display:flex;flex-direction:column;justify-content:center;gap:22px">
<div style="font-size:30px;font-weight:700;letter-spacing:.04em;color:#5d6577">Kanji Readings <span style="color:#b8452f">Quiz</span></div>
<div style="font-size:68px;font-weight:700;line-height:1.15">{line1}</div>
<div style="font-size:34px;color:#5d6577;line-height:1.4">{line2}</div>
</div></body></html>'''
        ttf=os.environ.get("KLEE_TTF")
        face=("@font-face{font-family:'KleeOG';src:url('file://%s');font-weight:600}"%ttf) if ttf and os.path.exists(ttf) else ""
        html=html.replace("<html>","<html><head><style>"+face+"</style></head>",1)
        tmp=os.path.join(WORK,"og.html"); open(tmp,"w",encoding="utf8").write(html)
        pg.set_viewport_size({"width":1200,"height":630}); pg.goto("file://"+tmp); pg.wait_for_timeout(300)
        pg.screenshot(path=f"{DIST}/og/{name}.png")
    og("default","読","One kanji,<br>many readings","Free quiz with real sentences. Easy to very hard.")
    for m in meta:
        og(SLUG[m["id"]],m["k"],f"How to read {m['k']}",f"{m['n']} readings with examples and a free quiz")
    b.close()
print("errs",errs)
