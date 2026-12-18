#!/usr/bin/env python3
"""Build the static site from _src/source-yomikata.html (data, CSS and JS source of truth).
Usage:  python3 _src/build.py && python3 _src/post.py   (run from anywhere)
Env:    SITE_URL (default https://kanjireadings.labfond.com), DIST (default: the repo root),
        WORK (scratch dir for intermediate files, default /tmp/kanji-build), PORT (post.py's local server, default 8765)."""
import re, os, shutil, json, html, hashlib, datetime, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
TODAY = os.environ.get("TODAY", datetime.date.today().isoformat())
ROOT = os.path.dirname(HERE)
WORK = os.environ.get("WORK","/tmp/kanji-build"); os.makedirs(WORK,exist_ok=True)
SITE   = os.environ.get("SITE_URL","https://kanjireadings.labfond.com")   # <-- change if the subdomain differs
HUB    = "https://labfond.com/"
FORM   = "https://docs.google.com/forms/d/1ul9e318yHhixHOjYTOZlA2eYhhNiN5sS4JxnIKr2HPA/"
OPER   = "FD"
SRC    = os.path.join(HERE,"source-yomikata.html")
DIST   = os.environ.get("DIST",ROOT)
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
css += "\n.brand a{color:inherit;text-decoration:none}\nfooter a{color:var(--muted)}\nfooter .links{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 0 10px}\nfooter .fine{margin:0}\n.page-text{max-width:66ch;display:flex;flex-direction:column;gap:12px}\n.page-text h1,.page-text h2{margin:0}\n.page-text a{color:var(--on)}\n"

# ---- JS changes
js = rep(js,'let cur=K[0], mode="this";',
 'const PAGE=window.PAGE||{kanji:null,url:""};\nconst SLUG='+json.dumps(SLUG)+';\nlet cur=PAGE.kanji?K.find(x=>x.id===PAGE.kanji):null, mode=cur?"this":"all";')
js = rep(js,'''$("index").innerHTML=K.map((x,i)=>`<button id="idx-${x.id}" data-i="${i}" aria-label="${x.k}, ${x.gloss}">${x.k}<small>${x.on.length+x.kun.length} readings</small></button>`).join("");
$("index").addEventListener("click",e=>{const b=e.target.closest("button");if(b)select(K[+b.dataset.i],true)});''',
 '''$("index").innerHTML=K.map(x=>`<a href="/kanji/${SLUG[x.id]}/" id="idx-${x.id}" lang="en" aria-label="${x.k}, ${x.gloss}: ${x.on.length+x.kun.length} readings"${cur&&cur===x?' aria-current="page"':""}><span lang="ja">${x.k}</span><small aria-hidden="true">${x.on.length+x.kun.length}</small></a>`).join("");''')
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
select(start,false);newRound();''','''if(cur){renderSheet();renderExamples();startChal(KANJI_KEYS.includes(cur.k)?cur.k:"mix")}
newRound();''')
# home: no "this kanji" mode button handled in HTML. startChal("mix") stays for home; for kanji pages we call startChal(cur.k) above.

# sanity: no leftover refs
assert not re.search(r"(?<![.\w])select\(",js), "select() still referenced"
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
 "const src=require('fs').readFileSync(process.argv[1],'utf8');const a=src.indexOf('const K = [');const b=src.indexOf('];',a)+2;"
 "const f=new Function(src.slice(a,b)+';return K.map(x=>({k:x.k,id:x.id,gloss:x.gloss,n:x.on.length+x.kun.length,words:x.ex.slice(0,4).map(e=>e.w+\" (\"+e.r+\")\")}))');"
 "console.log(JSON.stringify(f()))",SRC]))
meta.sort(key=lambda m:-m["n"]) if False else None
KM = {m["id"]:m for m in meta}
HAND_TEXT = urllib.parse.quote("".join(m["k"] for m in meta))

LOGO = "読"
ADSENSE = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8669900012623128" crossorigin="anonymous"></script>'

def head(title, desc, path, og, extra_ld, robots="index,follow", ads=True):
    url = SITE+path
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-GK0SS0BLJ9"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-GK0SS0BLJ9');</script>
{ADSENSE if (ads and "noindex" not in robots) else ""}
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&text={HAND_TEXT}&display=swap">
<link rel="stylesheet" href="/assets/style.css?v=1">
{extra_ld}
</head>
<body>
'''
def ld(obj): return '<script type="application/ld+json">'+json.dumps(obj,ensure_ascii=False)+'</script>'

FOOT = f'''<footer>
    <p class="links"><a href="/">Home</a><a href="/guide/which-reading/">Which reading?</a><a href="/sources/">Sources &amp; method</a><a href="/privacy/">Privacy policy</a><a href="{FORM}" rel="noopener">Contact</a><a href="{HUB}" rel="noopener">More tools by labfond</a></p>
    <p class="fine">Readings follow the official Jōyō Kanji table. Operated by {OPER}.</p>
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

  <p class="sec-label">Pick a kanji · the number is how many readings the official Jōyō list gives it · most first</p>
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
    pos = meta.index(m)
    prv = meta[pos-1] if pos>0 else None; nxt = meta[pos+1] if pos<len(meta)-1 else None
    pn_nav = '<nav class="pn" aria-label="Previous and next kanji">' + (f'<a href="/kanji/{SLUG[prv["id"]]}/" rel="prev"><span class="pk" lang="ja">{prv["k"]}</span><small>Previous · {prv["n"]} readings</small></a>' if prv else '<span></span>') + (f'<a href="/kanji/{SLUG[nxt["id"]]}/" rel="next"><small>Next · {nxt["n"]} readings</small><span class="pk" lang="ja">{nxt["k"]}</span></a>' if nxt else '<span></span>') + '</nav>'
    pg = head(title,desc,path,f"/og/{sl}.png",ld(bc))
    pg += wrap(f'''  <header>
    <p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p>
    <p class="tag">Most kanji have more than one reading, and the word decides which one.</p>
  </header>

  {sheet_sec}

  {quiz_sec}

  {chal_sec}

  <section class="examples" id="examples" aria-label="Example sentences"></section>

  {pn_nav}

  <p class="sec-label">Other kanji with many readings · the number is how many readings the Jōyō list gives it</p>
  {index_nav}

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
priv = head("Privacy Policy | Kanji Readings Quiz","How Kanji Readings Quiz handles data, cookies and advertising.","/privacy/","/og/default.png","",ads=False)+priv_body
pages.append(("/privacy/","privacy/index.html",priv))

# ---- guide: which reading
GUIDE_BODY = '<main class="page-text">\n<h1>Which reading do I use? On\'yomi, kun\'yomi and the patterns that decide</h1>\n<p>Most kanji have more than one reading. 生 has 12 in the official Jōyō Kanji table. The good news: you rarely have to guess. The reading is decided by the <b>word</b> the kanji is in, and a handful of patterns cover most words you will meet. This guide walks through them with examples.</p>\n\n<h2>1. Hiragana after the kanji → kun\'yomi</h2>\n<p>When a kanji is followed by hiragana that belong to the same word (okurigana), it is almost always read with its native Japanese reading, the kun\'yomi.</p>\n<table>\n<thead><tr><th>Word</th><th>Reading</th><th>Meaning</th></tr></thead>\n<tbody>\n<tr><td>生きる</td><td>いきる ikiru</td><td>to live</td></tr>\n<tr><td>明るい</td><td>あかるい akarui</td><td>bright</td></tr>\n<tr><td>行く</td><td>いく iku</td><td>to go</td></tr>\n<tr><td>上がる</td><td>あがる agaru</td><td>to go up</td></tr>\n</tbody>\n</table>\n\n<h2>2. Two or more kanji together → usually on\'yomi</h2>\n<p>Compounds made only of kanji are usually read with the Chinese-derived on\'yomi.</p>\n<table>\n<thead><tr><th>Word</th><th>Reading</th><th>Meaning</th></tr></thead>\n<tbody>\n<tr><td>先生</td><td>せんせい sensei</td><td>teacher</td></tr>\n<tr><td>説明</td><td>せつめい setsumei</td><td>explanation</td></tr>\n<tr><td>旅行</td><td>りょこう ryokou</td><td>trip</td></tr>\n<tr><td>毎日</td><td>まいにち mainichi</td><td>every day</td></tr>\n</tbody>\n</table>\n<p>There are exceptions. Some compounds use kun\'yomi for both kanji (朝日 あさひ asahi, "morning sun"), and some mix the two: 台所 だいどころ daidokoro ("kitchen") is on + kun, while 見本 みほん mihon ("sample") is kun + on. When a compound doesn\'t follow the usual pattern, learn it as a word.</p>\n\n<h2>3. A kanji on its own → often kun\'yomi</h2>\n<p>A single kanji used as a noun by itself is usually read with kun\'yomi: 日 ひ hi ("day, sun"), 山 やま yama ("mountain"), 生 なま nama ("raw").</p>\n\n<h2>4. Sounds change where words join</h2>\n<p>Readings can shift slightly when two parts join. Knowing the two most common changes makes many "irregular" words regular.</p>\n<ul>\n<li><b>Voicing (rendaku):</b> the first sound of the second part becomes voiced. 手 te + 紙 kami → 手紙 てがみ tegami ("letter"); 人 hito + 人 hito → 人々 ひとびと hitobito ("people").</li>\n<li><b>Small っ (gemination):</b> the end of the first part becomes a small っ. 学 gaku + 校 kou → 学校 がっこう gakkou ("school"); 一 ichi + 本 hon → 一本 いっぽん ippon ("one long object").</li>\n</ul>\n\n<h2>5. Special readings belong to the whole word</h2>\n<p>Some words have a reading for the word as a whole that can\'t be split by character. These are called jukujikun. Common ones: 今日 きょう kyou ("today"), 明日 あした ashita ("tomorrow"), 大人 おとな otona ("adult"), 芝生 しばふ shibafu ("lawn"). Memorize them as words.</p>\n\n<h2>6. Dates are their own system</h2>\n<p>Days of the month use special readings for the 1st to the 10th, the 14th, 20th and 24th: 一日 ついたち tsuitachi, 二日 ふつか futsuka, 三日 みっか mikka … 二十日 はつか hatsuka. Other dates use にち nichi (十一日 じゅういちにち). See the <a href="/kanji/nichi-day/">日 page</a> for the full pattern.</p>\n\n<h2>A study method that works</h2>\n<ol>\n<li><b>Learn words, not lists of readings.</b> "先生 = sensei" sticks better than "生 = sei, shou, i(kiru)…".</li>\n<li><b>Check for hiragana first.</b> If there is okurigana, try kun\'yomi; if it\'s an all-kanji compound, try on\'yomi.</li>\n<li><b>Test yourself.</b> Recalling an answer helps you remember it better than rereading. The quiz on each kanji page asks you to read real words in sentences.</li>\n</ol>\n<p>Practice with the kanji that have the most readings: <a href="/kanji/sei-life/">生</a>, <a href="/kanji/ka-down/">下</a>, <a href="/kanji/mei-bright/">明</a>, <a href="/kanji/jou-up/">上</a> and <a href="/kanji/kou-go/">行</a>, or start from the <a href="/">quiz home</a>.</p>\n<p><small>Readings follow the official Jōyō Kanji table. Romaji is a plain kana-by-kana guide. Written by FD, the operator of labfond.</small></p>\n</main>'
guide = head("Which Reading Do I Use? On'yomi vs Kun'yomi Patterns | Kanji Readings Quiz",'How to tell which reading a kanji takes: okurigana, compounds, single kanji, sound changes (rendaku, small っ), special readings and dates — with examples.',"/guide/which-reading/","/og/default.png","")+'<div class="wrap"><header><p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p></header>\n'+GUIDE_BODY+'\n'+FOOT+'\n</div>\n</body>\n</html>\n'
pages.append(("/guide/which-reading/","guide/which-reading/index.html",guide))

# ---- sources & method
SOURCES_BODY = f'''<main class="page-text">
<h1>Sources &amp; method: how the readings on this site are checked</h1>
<p>Kanji Readings Quiz teaches which reading a kanji takes in a given word. This page explains where the readings come from, how they are counted, and how the example sentences are written, so you can judge how far to trust them.</p>

<h2>Where the readings come from</h2>
<p>The list of readings for each kanji follows the <b>Jōyō Kanji table</b> (常用漢字表), the Japanese government's guideline list of 2,136 kanji for general use, revised in 2010. For each of the kanji on this site, the on'yomi and kun'yomi were compared with the readings in the Ministry of Education's <a href="https://www.mext.go.jp/a_menu/shotou/new-cs/1385768.htm" rel="noopener">reading table by school stage</a> (音訓の小・中・高等学校段階別割り振り表), which lists every reading in the Jōyō table. Readings outside the table are not counted. Rare readings that are in the table, such as 上せる (のぼせる), are listed on the kanji page but are not used in the quiz sentences.</p>

<h2>How readings are counted</h2>
<p>Every on'yomi and every kun'yomi is counted once. A kun'yomi with different endings counts separately, as in the Jōyō table: い(きる) and い(かす) are two readings of 生. The number on each kanji tile and in each page title is this count, so 生 shows 12 and 下 shows 12. Readings used only in names and place names (nanori) are not counted.</p>

<h2>Special readings</h2>
<p>Some words have a reading that belongs to the whole word and cannot be split by character, such as 大人 (おとな) and 今日 (きょう). The Jōyō table lists these in its appendix of special words (付表). On this site they are marked <b>Special</b>.</p>

<h2>Example words and sentences</h2>
<p>The example words, sentences and English translations are written for this site. Each sentence has one highlighted word. Where a word has two accepted readings, such as 明日 (あした, あす) or 二十日 (はつか, にじゅうにち), the quiz offers only one of them and explains the other after you answer. Individual word readings and meanings were checked against standard dictionaries such as the <i>Daijisen</i> (デジタル大辞泉, via Kotobank) and Weblio.</p>

<h2>Romaji</h2>
<p>Romaji is a plain kana-by-kana guide: long vowels are written out (ou, uu) rather than with macrons, and it follows the kana reading, not the spelling you might see on a sign.</p>

<h2>Corrections</h2>
<p>Readings and notes can contain mistakes. If you find one, please tell us through the <a href="{FORM}" rel="noopener">contact form</a> with the page and the word. Last updated: {TODAY}. Written by {OPER}, the operator of <a href="{HUB}" rel="noopener">labfond</a>.</p>
</main>'''
sources = head("Sources & Method: How the Readings Here Are Checked | Kanji Readings Quiz","Where the readings on Kanji Readings Quiz come from: the Jōyō Kanji table, how readings are counted, how example sentences are written, and how to report a mistake.","/sources/","/og/default.png","")+'<div class="wrap"><header><p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p></header>\n'+SOURCES_BODY+'\n'+FOOT+'\n</div>\n</body>\n</html>\n'
pages.append(("/sources/","sources/index.html",sources))

# 404
nf = head("Page not found | Kanji Readings Quiz","Page not found.","/404.html","/og/default.png","",robots="noindex")+f'<div class="wrap"><header><p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p></header><main class="page-text"><h1>Page not found</h1><p>That page does not exist. Try the <a href="/">quiz home</a> or pick a kanji below.</p><nav class="index" id="index"></nav></main></div>'+tail('{kanji:null,url:""}')
nf = nf.replace('<script src="/assets/app.js?v=1"></script>','')  # static page, no app
nf = nf.replace('<nav class="index" id="index"></nav>','<p>'+" ".join(f'<a href="/kanji/{SLUG[m["id"]]}/">{m["k"]}</a>' for m in meta)+'</p>')
pages.append(("/404.html","404.html",nf))

for path,f,content in pages:
    p=os.path.join(DIST,f); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,"w",encoding="utf8").write(content)

# sitemap, robots, favicon, .nojekyll
LM_FILE=os.path.join(HERE,"lastmod.json")
lm=json.load(open(LM_FILE)) if os.path.exists(LM_FILE) else {}
lastmod={}
for path,f,content in pages:
    h=hashlib.sha1(content.encode("utf8")).hexdigest()
    if lm.get(path,{}).get("h")!=h: lm[path]={"h":h,"d":TODAY}
    lastmod[path]=lm[path]["d"]
json.dump(lm,open(LM_FILE,"w"),indent=1,sort_keys=True)
urls=[("/",1.0)]+[(f"/kanji/{SLUG[m['id']]}/",0.8) for m in meta]+[("/guide/which-reading/",0.7),("/sources/",0.5),("/privacy/",0.2)]
open(DIST+"/sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{lastmod[u]}</lastmod><priority>{p}</priority></url>\n" for u,p in urls)+'</urlset>\n')
open(DIST+"/robots.txt","w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
open(DIST+"/favicon.svg","w",encoding="utf8").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#b8452f"/><text x="32" y="46" font-size="40" text-anchor="middle" fill="#fff" font-family="serif">読</text></svg>')
open(DIST+"/.nojekyll","w").write("")
json.dump({"meta":meta,"slug":SLUG,"site":SITE},open(os.path.join(WORK,"_meta.json"),"w"),ensure_ascii=False)
print("pages",len(pages))
