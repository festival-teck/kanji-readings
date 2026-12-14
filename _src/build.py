#!/usr/bin/env python3
"""Build the deployable static site from /home/claude/yomikata.html (source of truth).
Output: /home/claude/site-build/dist  (config at top)."""
import re, os, shutil, json, html
SITE   = os.environ.get("SITE_URL","https://kanjireadings.labfond.com")   # <-- change if the subdomain differs
HUB    = "https://labfond.com/"
FORM   = "https://docs.google.com/forms/d/1ul9e318yHhixHOjYTOZlA2eYhhNiN5sS4JxnIKr2HPA/"
OPER   = "FD"
SRC    = "/home/claude/yomikata.html"
DIST   = "/home/claude/site-build/dist"
SLUG = {"sei":"sei-life","ka":"ka-down","mei":"mei-bright","jou":"jou-up","bun":"bun-part","juu":"juu-heavy",
        "kyou":"kyou-strong","kou":"kou-go","go":"go-after","jo":"jo-woman","haku":"haku-white","dai":"dai-big",
        "nichi":"nichi-day","jin":"jin-person","kaku":"kaku-corner"}

s = open(SRC,encoding="utf8").read()
def cut(a,b,text=s):
    i=text.index(a); j=text.index(b,i); return text[i+len(a):j]
css = cut("<style>\n","\n</style>")
js  = cut("<script>\n","\n</script>")
body= cut("<body>","</body>") if "<body>" in s else None

def rep(t,old,new,count=1):
    assert old in t, "missing: "+old[:70]
    return t.replace(old,new,count)

# ---- CSS: index entries become links
css = css.replace(".index button",".index a")
css = rep(css,"display:flex;flex-direction:column;align-items:center;gap:6px}","display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none}")
css = rep(css,".index a:focus-visible,",".index a:focus-visible,")
css += "\n.brand a{color:inherit;text-decoration:none}\nfooter a{color:var(--muted)}\nfooter .links{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 0 10px}\n.page-text{max-width:66ch;display:flex;flex-direction:column;gap:12px}\n.page-text h1,.page-text h2{margin:0}\n.page-text a{color:var(--on)}\n"

# ---- JS changes
js = rep(js,'let cur=K[0], mode="this";',
 'const PAGE=window.PAGE||{kanji:null,url:""};\nconst SLUG='+json.dumps(SLUG)+';\nlet cur=PAGE.kanji?K.find(x=>x.id===PAGE.kanji):null, mode=cur?"this":"all";')
js = rep(js,'''$("index").innerHTML=K.map((x,i)=>`<button id="idx-${x.id}" data-i="${i}" aria-label="${x.k}, ${x.gloss}">${x.k}<small>${x.on.length+x.kun.length} readings</small></button>`).join("");
$("index").addEventListener("click",e=>{const b=e.target.closest("button");if(b)select(K[+b.dataset.i],true)});''',
 '''$("index").innerHTML=K.map(x=>`<a href="/kanji/${SLUG[x.id]}/" id="idx-${x.id}" lang="en" aria-label="${x.k}, ${x.gloss}: ${x.on.length+x.kun.length} readings"${cur&&cur===x?' aria-current="page"':""}><span lang="ja">${x.k}</span><small>${x.on.length+x.kun.length} readings</small></a>`).join("");''')
js = rep(js,'<h2 class="sheet-title">How to read ${x.k}: ${n} readings with examples</h2>','<h1 class="sheet-title">How to read ${x.k}: ${n} readings with examples</h1>')
js = rep(js,'  document.querySelectorAll("#index button").forEach(b=>b.setAttribute("aria-current",K[+b.dataset.i]===cur));\n','')
js = rep(js,'''function select(x,push){
  cur=x;renderSheet();
  try{if(push)history.replaceState(null,"","#"+x.id)}catch(e){}
  if(mode==="this")newRound();
}
''','')
js = rep(js,'const SHARE_URL=""; /* set to the public page URL when deployed */','const SHARE_URL=PAGE.url||location.href.split("#")[0];')
js = js.replace("on Yomikata 読み方","on Kanji Readings Quiz")
js = rep(js,'''const start=K.find(x=>x.id===location.hash.slice(1))||K[0];
select(start,false);newRound();''','''if(cur){renderSheet();startChal(KANJI_KEYS.includes(cur.k)?cur.k:"mix")}
newRound();''')
# home: no "this kanji" mode button handled in HTML. startChal("mix") stays for home; for kanji pages we call startChal(cur.k) above.

# sanity: no leftover refs
assert not re.search(r"(?<![.\w])select\(",js), "select() still referenced"
open("/home/claude/site-build/_app.js","w",encoding="utf8").write(js)
open("/home/claude/site-build/_style.css","w",encoding="utf8").write(css)
print("css",len(css),"js",len(js))

# =================== stage 2: pages ===================
def section(start_marker, tag="section"):
    i=s.index(start_marker); j=s.index("</"+tag+">",i)+len("</"+tag+">"); return s[i:j]
chal_sec = section('<section class="chal"')
quiz_sec = section('<section class="quiz">')
why_sec  = section('<section class="explain"')
sheet_sec= '<section class="sheet" id="sheet" aria-label="Readings for the selected kanji"></section>'
index_nav= '<nav class="index" id="index" aria-label="All kanji"></nav>'
# quiz modes for home: no "this kanji"
quiz_home = quiz_sec.replace('<button id="m-this" data-mode="this" aria-pressed="true">This kanji</button>\n        ','').replace('<button id="m-all" data-mode="all" aria-pressed="false">','<button id="m-all" data-mode="all" aria-pressed="true">')
assert 'm-this' not in quiz_home and 'id="m-all" data-mode="all" aria-pressed="true"' in quiz_home

# kanji data for meta text (evaluate K via node)
import subprocess
meta = json.loads(subprocess.check_output(["node","-e",
 "const src=require('fs').readFileSync('/home/claude/yomikata.html','utf8');const a=src.indexOf('const K = [');const b=src.indexOf('];',a)+2;"
 "const f=new Function(src.slice(a,b)+';return K.map(x=>({k:x.k,id:x.id,gloss:x.gloss,n:x.on.length+x.kun.length,words:x.ex.slice(0,4).map(e=>e.w+\" (\"+e.r+\")\")}))');"
 "console.log(JSON.stringify(f()))"]))
meta.sort(key=lambda m:-m["n"]) if False else None
KM = {m["id"]:m for m in meta}

LOGO = "読"
ADSENSE = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8669900012623128" crossorigin="anonymous"></script>'

def head(title, desc, path, og, extra_ld, robots="index,follow"):
    url = SITE+path
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-GK0SS0BLJ9"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-GK0SS0BLJ9');</script>
{"" if "noindex" in robots else ADSENSE}
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc,quote=True)}">
<meta name="robots" content="{robots}">
<link rel="canonical" href="{url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kanji Readings Quiz">
<meta property="og:title" content="{html.escape(title,quote=True)}">
<meta property="og:description" content="{html.escape(desc,quote=True)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}{og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{html.escape(title,quote=True)}">
<meta name="twitter:description" content="{html.escape(desc,quote=True)}">
<meta name="twitter:image" content="{SITE}{og}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/style.css?v=1">
{extra_ld}
</head>
<body>
'''
def ld(obj): return '<script type="application/ld+json">'+json.dumps(obj,ensure_ascii=False)+'</script>'

FOOT = f'''<footer>
    <p class="links"><a href="/">Home</a><a href="/privacy/">Privacy policy</a><a href="{FORM}" rel="noopener">Contact</a><a href="{HUB}" rel="noopener">More tools by labfond</a></p>
    Readings follow the official Jōyō Kanji table. Romaji is a plain kana-by-kana guide, with long vowels written out (ou, uu) instead of macrons. On'yomi (Chinese-derived) in blue, kun'yomi (native Japanese) in green. Special readings belong to the whole word, not to one character. Reading counts follow the Jōyō table; counting names and place names, 生 is said to have over 100. Operated by {OPER}.
  </footer>'''
def tail(page_json):
    return f'''
<script>window.PAGE={page_json};</script>
<script src="/assets/app.js?v=1"></script>
</body>
</html>
'''
def wrap(inner): return f'<div class="wrap">\n{inner}\n</div>'

os.makedirs(DIST+"/assets",exist_ok=True)
open(DIST+"/assets/style.css","w",encoding="utf8").write(css)
open(DIST+"/assets/app.js","w",encoding="utf8").write(js)

pages=[]  # (path,file)
# ---- home
H_TITLE="Kanji Readings Quiz: Learn Which Reading a Kanji Uses"
H_DESC="Japanese kanji often have many readings: 生 has 12, 下 has 12, 明 has 11. Play a free quiz of real sentences to learn which reading fits, from easy to very hard."
home = head(H_TITLE,H_DESC,"/","/og/default.png",ld({"@context":"https://schema.org","@type":"WebSite","name":"Kanji Readings Quiz","url":SITE+"/","description":H_DESC,"inLanguage":"en"}))
home += wrap(f'''  <header>
    <h1 class="brand">Kanji Readings <span>Quiz</span></h1>
    <p class="tag">Most kanji have more than one reading, and the word decides which one. Learn the patterns, then try the quiz, from easy to very hard.</p>
  </header>

  {chal_sec}

  <p class="sec-label">Pick a kanji · most readings first · official Jōyō list</p>
  {index_nav}

  {quiz_home}

  {why_sec}

  {FOOT}''')+tail('{kanji:null,url:"'+SITE+'/"}')
pages.append(("/","index.html",home))

# ---- kanji pages
for m in meta:
    sl=SLUG[m["id"]]; path=f"/kanji/{sl}/"
    n=m["n"]; k=m["k"]
    title=f"How to Read {k}: All {n} Readings with Examples & Quiz"
    desc=f"{k} ({m['gloss']}) has {n} readings in the Jōyō Kanji table. See each reading with example words, learn how to tell them apart, and test yourself with a free quiz."
    bc={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"Kanji Readings Quiz","item":SITE+"/"},
        {"@type":"ListItem","position":2,"name":f"How to read {k}","item":SITE+path}]}
    pg = head(title,desc,path,f"/og/{sl}.png",ld(bc))
    pg += wrap(f'''  <header>
    <p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p>
    <p class="tag">Most kanji have more than one reading, and the word decides which one.</p>
  </header>

  {sheet_sec}

  {quiz_sec}

  {chal_sec}

  <p class="sec-label">Other kanji with many readings</p>
  {index_nav}

  {why_sec}

  {FOOT}''')+tail('{kanji:"'+m["id"]+'",url:"'+SITE+path+'"}')
    pages.append((path,path.strip("/")+"/index.html",pg))

# ---- privacy
priv_body=f'''<div class="wrap"><header><p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p></header>
<main class="page-text">
<h1>Privacy policy</h1>
<p>This site (Kanji Readings Quiz, {SITE.replace("https://","")}) is operated by {OPER}. This page explains what information is handled when you use it.</p>
<h2>Information we collect</h2>
<p>The quiz runs in your browser. Your answers and scores are not sent to a server and are not stored. We do not ask you to create an account or enter personal information.</p>
<h2>Cookies and advertising</h2>
<p>We may show ads served by third-party vendors, including Google AdSense. These vendors may use cookies to serve ads based on your visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this site and other sites on the Internet. You can opt out of personalised advertising in <a href="https://adssettings.google.com/" rel="noopener">Google's Ads Settings</a>, You can also opt out of a third-party vendor's use of cookies for personalised advertising by visiting <a href="https://optout.aboutads.info/" rel="noopener">www.aboutads.info</a>. Learn more at <a href="https://policies.google.com/technologies/ads" rel="noopener">Google's advertising policies</a>.</p>
<h2>Access analysis</h2>
<p>We may use an access analysis tool, such as Google Analytics, to understand how the site is used. It collects data through cookies in an anonymous form that does not identify individuals. You can refuse this by disabling cookies in your browser settings.</p>
<h2>Fonts</h2>
<p>Fonts are loaded from Google Fonts, which may receive your IP address when the page loads.</p>
<h2>Sharing</h2>
<p>The share button opens a pre-filled post on X (Twitter) only when you press it. Nothing is posted without your action.</p>
<h2>Changes</h2>
<p>We may update this policy. The current version is always on this page.</p>
<h2>Contact</h2>
<p>Questions or corrections: <a href="{FORM}" rel="noopener">contact form</a>. Other tools by {OPER}: <a href="{HUB}" rel="noopener">labfond.com</a>.</p>
</main>
{FOOT}
</div>
</body>
</html>
'''
priv = head("Privacy Policy | Kanji Readings Quiz","How Kanji Readings Quiz handles data, cookies and advertising.","/privacy/","/og/default.png","")+priv_body
pages.append(("/privacy/","privacy/index.html",priv))

# 404
nf = head("Page not found | Kanji Readings Quiz","Page not found.","/404.html","/og/default.png","",robots="noindex")+f'<div class="wrap"><header><p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p></header><main class="page-text"><h1>Page not found</h1><p>That page does not exist. Try the <a href="/">quiz home</a> or pick a kanji below.</p><nav class="index" id="index"></nav></main></div>'+tail('{kanji:null,url:""}')
nf = nf.replace('<script src="/assets/app.js?v=1"></script>','')  # static page, no app
nf = nf.replace('<nav class="index" id="index"></nav>','<p>'+" ".join(f'<a href="/kanji/{SLUG[m["id"]]}/">{m["k"]}</a>' for m in meta)+'</p>')
pages.append(("/404.html","404.html",nf))

for path,f,content in pages:
    p=os.path.join(DIST,f); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,"w",encoding="utf8").write(content)

# sitemap, robots, favicon, .nojekyll
today="2026-11-11"
urls=[("/",1.0)]+[(f"/kanji/{SLUG[m['id']]}/",0.8) for m in meta]+[("/privacy/",0.2)]
open(DIST+"/sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod><priority>{p}</priority></url>\n" for u,p in urls)+'</urlset>\n')
open(DIST+"/robots.txt","w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
open(DIST+"/favicon.svg","w",encoding="utf8").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#b8452f"/><text x="32" y="46" font-size="40" text-anchor="middle" fill="#fff" font-family="serif">読</text></svg>')
open(DIST+"/.nojekyll","w").write("")
json.dump({"meta":meta,"slug":SLUG,"site":SITE},open("/home/claude/site-build/_meta.json","w"),ensure_ascii=False)
print("pages",len(pages))
