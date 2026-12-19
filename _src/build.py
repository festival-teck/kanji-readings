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
        "nichi":"nichi-day","jin":"jin-person","kaku":"kaku-corner","gou":"gou-fit","shoku":"shoku-eat"}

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
GUIDE_BODY = '<main class="page-text">\n<h1>Which reading do I use? On\'yomi, kun\'yomi and the patterns that decide</h1>\n<p>Most kanji have more than one reading. 生 has 12 in the official Jōyō Kanji table. The good news: you rarely have to guess. The reading is decided by the <b>word</b> the kanji is in, and a handful of patterns cover most words you will meet. This guide walks through them with examples.</p>\n\n<h2>1. Hiragana after the kanji → kun\'yomi</h2>\n<p>When a kanji is followed by hiragana that belong to the same word (okurigana), it is almost always read with its native Japanese reading, the kun\'yomi.</p>\n<table>\n<thead><tr><th>Word</th><th>Reading</th><th>Meaning</th></tr></thead>\n<tbody>\n<tr><td>生きる</td><td>いきる ikiru</td><td>to live</td></tr>\n<tr><td>明るい</td><td>あかるい akarui</td><td>bright</td></tr>\n<tr><td>行く</td><td>いく iku</td><td>to go</td></tr>\n<tr><td>上がる</td><td>あがる agaru</td><td>to go up</td></tr>\n</tbody>\n</table>\n\n<h2>2. Two or more kanji together → usually on\'yomi</h2>\n<p>Compounds made only of kanji are usually read with the Chinese-derived on\'yomi.</p>\n<table>\n<thead><tr><th>Word</th><th>Reading</th><th>Meaning</th></tr></thead>\n<tbody>\n<tr><td>先生</td><td>せんせい sensei</td><td>teacher</td></tr>\n<tr><td>説明</td><td>せつめい setsumei</td><td>explanation</td></tr>\n<tr><td>旅行</td><td>りょこう ryokou</td><td>trip</td></tr>\n<tr><td>毎日</td><td>まいにち mainichi</td><td>every day</td></tr>\n</tbody>\n</table>\n<p>There are exceptions. Some compounds use kun\'yomi for both kanji (朝日 あさひ asahi, "morning sun"), and some mix the two: 台所 だいどころ daidokoro ("kitchen") is on + kun, while 見本 みほん mihon ("sample") is kun + on. When a compound doesn\'t follow the usual pattern, learn it as a word.</p>\n\n<h2>3. A kanji on its own → often kun\'yomi</h2>\n<p>A single kanji used as a noun by itself is usually read with kun\'yomi: 日 ひ hi ("day, sun"), 山 やま yama ("mountain"), 生 なま nama ("raw").</p>\n\n<h2>4. Sounds change where words join</h2>\n<p>Readings can shift slightly when two parts join. Knowing the two most common changes makes many "irregular" words regular.</p>\n<ul>\n<li><b>Voicing (rendaku):</b> the first sound of the second part becomes voiced. 手 te + 紙 kami → 手紙 てがみ tegami ("letter"); 人 hito + 人 hito → 人々 ひとびと hitobito ("people").</li>\n<li><b>Small っ (gemination):</b> the end of the first part becomes a small っ. 学 gaku + 校 kou → 学校 がっこう gakkou ("school"); 一 ichi + 本 hon → 一本 いっぽん ippon ("one long object").</li>\n</ul>\n\n<h2>5. Special readings belong to the whole word</h2>\n<p>Some words have a reading for the word as a whole that can\'t be split by character. These are called jukujikun. Common ones: 今日 きょう kyou ("today"), 明日 あした ashita ("tomorrow"), 大人 おとな otona ("adult"), 芝生 しばふ shibafu ("lawn"). Memorize them as words.</p>\n\n<h2>6. Dates are their own system</h2>\n<p>Days of the month use special readings for the 1st to the 10th, the 14th, 20th and 24th: 一日 ついたち tsuitachi, 二日 ふつか futsuka, 三日 みっか mikka … 二十日 はつか hatsuka. Other dates use にち nichi (十一日 じゅういちにち). See the <a href="/kanji/nichi-day/">日 page</a> for the full pattern.</p>\n\n<h2>A study method that works</h2>\n<ol>\n<li><b>Learn words, not lists of readings.</b> "先生 = sensei" sticks better than "生 = sei, shou, i(kiru)…".</li>\n<li><b>Check for hiragana first.</b> If there is okurigana, try kun\'yomi; if it\'s an all-kanji compound, try on\'yomi.</li>\n<li><b>Test yourself.</b> Recalling an answer helps you remember it better than rereading. The quiz on each kanji page asks you to read real words in sentences.</li>\n</ol>\n<p>Practice with the kanji that have the most readings: <a href="/kanji/sei-life/">生</a>, <a href="/kanji/ka-down/">下</a>, <a href="/kanji/mei-bright/">明</a>, <a href="/kanji/jou-up/">上</a> and <a href="/kanji/kou-go/">行</a>, or start from the <a href="/">quiz home</a>.</p>\n<p>Go deeper: <a href="/guide/dates/">Japanese dates</a> · <a href="/guide/sound-changes/">Sound changes (rendaku, small っ)</a> · <a href="/guide/counters/">Counters</a> · <a href="/guide/special-readings/">Special readings</a>.</p>\n<p><small>Readings follow the official Jōyō Kanji table. Romaji is a plain kana-by-kana guide. Written by FD, the operator of labfond.</small></p>\n</main>'
guide = head("Which Reading Do I Use? On'yomi vs Kun'yomi Patterns | Kanji Readings Quiz",'How to tell which reading a kanji takes: okurigana, compounds, single kanji, sound changes (rendaku, small っ), special readings and dates — with examples.',"/guide/which-reading/","/og/default.png","")+'<div class="wrap"><header><p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p></header>\n'+GUIDE_BODY+'\n'+FOOT+'\n</div>\n</body>\n</html>\n'
pages.append(("/guide/which-reading/","guide/which-reading/index.html",guide))

# ---- deeper guides (same template as the main guide)
def guide_page(slug, title, desc, body):
    path = f"/guide/{slug}/"
    html = head(title, desc, path, "/og/default.png", "") + '<div class="wrap"><header><p class="brand"><a href="/">Kanji Readings <span>Quiz</span></a></p></header>\n<main class="page-text">\n' + body + '\n<p><small>Readings follow the official Jōyō Kanji table. Romaji is a plain kana-by-kana guide. Written by ' + OPER + ', the operator of labfond.</small></p>\n</main>\n' + FOOT + '\n</div>\n</body>\n</html>\n'
    pages.append((path, f"guide/{slug}/index.html", html))
    return path

COUNTERS_BODY = '''<h1>Japanese counters: how the reading changes with the number</h1>
<p>In Japanese you count things with a counter word attached to the number: 本 for long thin things, 匹 for small animals, 杯 for cups and glasses, 階 for floors, 人 for people. The counter is written with one kanji, but its reading can change with the number in front of it. Most of those changes follow the two sound changes described in <a href="/guide/sound-changes/">Sound changes</a>: voicing (rendaku) and the small っ.</p>

<h2>The pattern behind it</h2>
<p>For the common sound-changing counters, the same numbers cause the changes:</p>
<ul>
<li><b>1, 6, 8 and 10</b> usually take the small っ and, if the counter starts with <i>h</i>, a <i>p</i>: いっぽん, ろっぽん, はっぽん, じゅっぽん.</li>
<li><b>3 and "how many" (何)</b> usually voice the counter: さんぼん, さんびき, さんばい, なんぼん.</li>
<li><b>Other numbers</b> take the plain reading: にほん, ごひき, ななはい.</li>
</ul>
<p>The learners' trap is that this applies to some counters and not others. 個 and 冊 take the small っ but are never voiced, and 人 does not follow the pattern at all for 1 and 2.</p>

<h2>本 (hon): long, thin things</h2>
<p>Pens, bottles, trees, umbrellas, train lines. 本 changes with three sounds: hon, pon and bon.</p>
<table><thead><tr><th>Number</th><th>Reading</th></tr></thead><tbody><tr><td>1</td><td>いっぽん ippon</td></tr><tr><td>2</td><td>にほん nihon</td></tr><tr><td>3</td><td>さんぼん sanbon</td></tr><tr><td>4</td><td>よんほん yonhon</td></tr><tr><td>5</td><td>ごほん gohon</td></tr><tr><td>6</td><td>ろっぽん roppon</td></tr><tr><td>7</td><td>ななほん nanahon</td></tr><tr><td>8</td><td>はっぽん happon / はちほん hachihon</td></tr><tr><td>9</td><td>きゅうほん kyuuhon</td></tr><tr><td>10</td><td>じゅっぽん juppon</td></tr><tr><td>how many</td><td>なんぼん nanbon</td></tr></tbody></table>
<p>For 8 and 10, a second form is also accepted for some counters, such as はちほん for 八本 and じっぽん for 十本. The first form in each table is the usual one.</p>

<h2>匹 (hiki): small animals</h2>
<p>Cats, dogs, fish, insects. The pattern is the same as 本: hiki, piki, biki.</p>
<table><thead><tr><th>Number</th><th>Reading</th></tr></thead><tbody><tr><td>1</td><td>いっぴき ippiki</td></tr><tr><td>2</td><td>にひき nihiki</td></tr><tr><td>3</td><td>さんびき sanbiki</td></tr><tr><td>4</td><td>よんひき yonhiki</td></tr><tr><td>5</td><td>ごひき gohiki</td></tr><tr><td>6</td><td>ろっぴき roppiki</td></tr><tr><td>7</td><td>ななひき nanahiki</td></tr><tr><td>8</td><td>はっぴき happiki</td></tr><tr><td>9</td><td>きゅうひき kyuuhiki</td></tr><tr><td>10</td><td>じゅっぴき juppiki</td></tr><tr><td>how many</td><td>なんびき nanbiki</td></tr></tbody></table>
<h2>杯 (hai): cups, glasses, bowls</h2>
<p>A cup of tea, a glass of water, a bowl of rice. Again hai, pai and bai.</p>
<table><thead><tr><th>Number</th><th>Reading</th></tr></thead><tbody><tr><td>1</td><td>いっぱい ippai</td></tr><tr><td>2</td><td>にはい nihai</td></tr><tr><td>3</td><td>さんばい sanbai</td></tr><tr><td>4</td><td>よんはい yonhai</td></tr><tr><td>5</td><td>ごはい gohai</td></tr><tr><td>6</td><td>ろっぱい roppai</td></tr><tr><td>7</td><td>ななはい nanahai</td></tr><tr><td>8</td><td>はっぱい happai</td></tr><tr><td>9</td><td>きゅうはい kyuuhai</td></tr><tr><td>10</td><td>じゅっぱい juppai</td></tr><tr><td>how many</td><td>なんばい nanbai</td></tr></tbody></table>
<p>いっぱい is also an ordinary word meaning "full" (お腹がいっぱい, "my stomach is full"). The counter 一杯 and the adjective share the sound, and context tells them apart.</p>

<h2>階 (kai): floors of a building</h2>
<p>階 is the clearest case where the number 3 and "how many" voice the sound: kai becomes gai.</p>
<table><thead><tr><th>Number</th><th>Reading</th></tr></thead><tbody><tr><td>1</td><td>いっかい ikkai</td></tr><tr><td>2</td><td>にかい nikai</td></tr><tr><td>3</td><td>さんがい sangai</td></tr><tr><td>4</td><td>よんかい yonkai</td></tr><tr><td>5</td><td>ごかい gokai</td></tr><tr><td>6</td><td>ろっかい rokkai</td></tr><tr><td>7</td><td>ななかい nanakai</td></tr><tr><td>8</td><td>はっかい hakkai</td></tr><tr><td>9</td><td>きゅうかい kyuukai</td></tr><tr><td>10</td><td>じゅっかい jukkai</td></tr><tr><td>how many</td><td>なんがい nangai</td></tr></tbody></table>
<p>Do not mix this up with 回 (kai), the counter for times and occurrences, which has the same sound and is always かい: 三回 さんかい. 三階 さんがい is the third floor, and 三回 さんかい is three times.</p>

<h2>人 (nin): people</h2>
<p>人 has special words for one and two people, and a few traps after that.</p>
<table><thead><tr><th>Number</th><th>Reading</th><th>Note</th></tr></thead><tbody><tr><td>1</td><td>ひとり hitori</td><td>special word</td></tr><tr><td>2</td><td>ふたり futari</td><td>special word</td></tr><tr><td>3</td><td>さんにん sannin</td><td>regular</td></tr><tr><td>4</td><td>よにん yonin</td><td>not よんにん</td></tr><tr><td>5</td><td>ごにん gonin</td><td>regular</td></tr><tr><td>6</td><td>ろくにん rokunin</td><td>regular</td></tr><tr><td>7</td><td>ななにん / しちにん</td><td>both are used</td></tr><tr><td>8</td><td>はちにん hachinin</td><td>regular</td></tr><tr><td>9</td><td>きゅうにん / くにん</td><td>both are used</td></tr><tr><td>10</td><td>じゅうにん juunin</td><td>regular</td></tr><tr><td>how many</td><td>なんにん nannin</td><td></td></tr></tbody></table>
<p>The special words ひとり and ふたり are the same as in the <a href="/guide/special-readings/">special readings</a> guide. They are learned as whole words, and the pattern for 人 starts at three.</p>

<h2>A short list to learn first</h2>
<ol>
<li>Learn 本, 匹, 杯 and 階 together: they take the same sounds with 1, 3, 6, 8, 10 and "how many".</li>
<li>Remember that 4 is よん with these counters, but よ for 人 (よにん) and for the time word 四時 (よじ).</li>
<li>Treat ひとり and ふたり as separate words.</li>
<li>When a new counter appears, check its first row: ask whether the sound changes with 1, 3, 6, 8 and 10.</li>
</ol>
<p>Related: <a href="/guide/sound-changes/">Sound changes</a> · <a href="/guide/dates/">Japanese dates</a> · <a href="/guide/which-reading/">Which reading do I use?</a></p>'''

DATES_BODY = '''<h1>Japanese dates: how to read days, months and weekdays</h1>
<p>Dates are the place where learners meet the most "irregular" readings at once. The good news is that the system is small: twelve month names that follow one rule, seven weekday names, and a short list of special day-of-the-month readings. Learn those and you can read almost any date.</p>

<h2>Months: number + 月 (がつ)</h2>
<p>Months are the number plus 月 <i>gatsu</i>, and each number takes its normal reading. Three are easy to get wrong because the number is read in an unexpected way.</p>
<table>
<thead><tr><th>Month</th><th>Reading</th><th>Watch out</th></tr></thead>
<tbody>
<tr><td>一月</td><td>いちがつ ichigatsu</td><td></td></tr>
<tr><td>四月</td><td>しがつ shigatsu</td><td>4 is し here, not よん</td></tr>
<tr><td>七月</td><td>しちがつ shichigatsu</td><td>7 is しち here, not なな</td></tr>
<tr><td>九月</td><td>くがつ kugatsu</td><td>9 is く here, not きゅう</td></tr>
</tbody>
</table>
<p>The other months are regular: 二月 にがつ, 三月 さんがつ, 五月 ごがつ, 六月 ろくがつ, 八月 はちがつ, 十月 じゅうがつ, 十一月 じゅういちがつ, 十二月 じゅうにがつ.</p>

<h2>Days of the month: the special readings</h2>
<p>The first ten days, plus the 14th, 20th and 24th, have their own readings. These are native Japanese counting words, which is why they do not look like the number.</p>
<table>
<thead><tr><th>Day</th><th>Reading</th></tr></thead>
<tbody>
<tr><td>一日</td><td>ついたち tsuitachi</td></tr>
<tr><td>二日</td><td>ふつか futsuka</td></tr>
<tr><td>三日</td><td>みっか mikka</td></tr>
<tr><td>四日</td><td>よっか yokka</td></tr>
<tr><td>五日</td><td>いつか itsuka</td></tr>
<tr><td>六日</td><td>むいか muika</td></tr>
<tr><td>七日</td><td>なのか nanoka</td></tr>
<tr><td>八日</td><td>ようか youka</td></tr>
<tr><td>九日</td><td>ここのか kokonoka</td></tr>
<tr><td>十日</td><td>とおか tooka</td></tr>
<tr><td>十四日</td><td>じゅうよっか juuyokka</td></tr>
<tr><td>二十日</td><td>はつか hatsuka</td></tr>
<tr><td>二十四日</td><td>にじゅうよっか nijuuyokka</td></tr>
</tbody>
</table>
<p>Every other day is the number plus 日 <i>nichi</i>: 十一日 じゅういちにち, 十二日 じゅうににち, 十五日 じゅうごにち, 二十一日 にじゅういちにち, 三十一日 さんじゅういちにち. Watch the numbers 7 and 9 in the teens and twenties: the usual readings are 十七日 じゅうしちにち, 十九日 じゅうくにち and 二十九日 にじゅうくにち.</p>

<h2>Two traps</h2>
<ul>
<li><b>一日 has two readings.</b> As a date, "the 1st", it is ついたち. As an amount of time, "one day" or "all day", it is いちにち: 一日中 いちにちじゅう ("all day long"). Context decides.</li>
<li><b>二十日 and 二十歳 look alike.</b> 二十日 is はつか ("the 20th" or "twenty days"). The age 二十歳 is はたち ("twenty years old"). Both are special words that cannot be split into single-kanji readings.</li>
</ul>

<h2>Weekdays: the element + 曜日</h2>
<p>Weekday names are built from the Japanese names of the sun, moon and five elements, followed by 曜日 <i>youbi</i>.</p>
<table>
<thead><tr><th>Weekday</th><th>Reading</th></tr></thead>
<tbody>
<tr><td>日曜日</td><td>にちようび nichiyoubi</td></tr>
<tr><td>月曜日</td><td>げつようび getsuyoubi</td></tr>
<tr><td>火曜日</td><td>かようび kayoubi</td></tr>
<tr><td>水曜日</td><td>すいようび suiyoubi</td></tr>
<tr><td>木曜日</td><td>もくようび mokuyoubi</td></tr>
<tr><td>金曜日</td><td>きんようび kinyoubi</td></tr>
<tr><td>土曜日</td><td>どようび doyoubi</td></tr>
</tbody>
</table>
<p>Note that 日 is read にち here and 月 is read げつ: the same on'yomi they use in 日本 and 月. In casual writing the 曜日 is often dropped, and you will see just 月, 火, 水 and so on.</p>

<h2>A quick way to practise</h2>
<ol>
<li>Memorise the ten day words as one chant: ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか.</li>
<li>Derive 14 and 24 from 4: じゅう + よっか, にじゅう + よっか.</li>
<li>Treat 20 as a separate word, はつか.</li>
<li>Read every other day as number + にち.</li>
</ol>
<p>For more on how 日 behaves in other words, see the <a href="/kanji/nichi-day/">日 page</a>. For a wider view of words that cannot be split into single-kanji readings, read <a href="/guide/special-readings/">special readings (jukujikun)</a>.</p>'''

RENDAKU_BODY = '''<h1>Sound changes in compounds: rendaku and the small っ</h1>
<p>When two words join, the reading of the second (or the first) part often shifts. Two changes cover a large share of the "irregular" words you will meet: voicing (rendaku) and the small っ.</p>

<h2>Rendaku: why 手 + 紙 becomes てがみ, not てかみ</h2>
<p>Rendaku (連濁) is a sound change in which the first consonant of the second part of a compound becomes voiced: <i>k</i> becomes <i>g</i>, <i>s</i> becomes <i>z</i>, <i>t</i> becomes <i>d</i>, <i>h</i> becomes <i>b</i>. It explains why the same kanji can be read two ways depending on where it sits in a word.</p>

<h3>The basic pattern</h3>
<table>
<thead><tr><th>Word</th><th>Parts</th><th>Reading</th><th>Change</th></tr></thead>
<tbody>
<tr><td>手紙</td><td>て + かみ</td><td>てがみ tegami</td><td>k → g</td></tr>
<tr><td>星空</td><td>ほし + そら</td><td>ほしぞら hoshizora</td><td>s → z</td></tr>
<tr><td>本棚</td><td>ほん + たな</td><td>ほんだな hondana</td><td>t → d</td></tr>
<tr><td>花火</td><td>はな + ひ</td><td>はなび hanabi</td><td>h → b</td></tr>
<tr><td>言葉</td><td>こと + は</td><td>ことば kotoba</td><td>h → b</td></tr>
</tbody>
</table>
<p>The kanji did not change. 紙 is read かみ on its own and 日 or 火 can be ひ, but inside a compound the second part is voiced.</p>

<h3>Repeated kanji</h3>
<p>When a word is made by repeating a kanji, the second copy is often voiced, and the repeat mark 々 stands for it: 人々 ひとびと (people), 時々 ときどき (sometimes), 国々 くにぐに (countries), 山々 やまやま (mountains), 日々 ひび (day after day). Not every repeat is voiced, though: 年々 is read ねんねん.</p>

<h3>Rendaku is not a hard rule</h3>
<p>Rendaku is a tendency, not a law you can apply blindly. Whether a given word has it is something you learn with the word. Three guidelines help:</p>
<ul>
<li><b>It is a kun'yomi habit.</b> Native Japanese compounds such as 手紙, 星空 and 花火 show it often. Compounds made of two on'yomi, such as 学校 がっこう or 毎日 まいにち, usually do not.</li>
<li><b>A voiced sound already in the second part usually blocks it.</b> This is known as Lyman's law. 神 かみ + 風 かぜ is 神風 かみかぜ, not かみがぜ, because かぜ already contains a voiced <i>z</i>. Compare 折り紙 おりがみ, where かみ has no voiced sound and rendaku applies.</li>
<li><b>Meaning and word type matter.</b> Some compounds where the two parts are listed side by side, as in 草木 くさき ("plants and trees"), stay unvoiced.</li>
</ul>
<p>There are many exceptions to all of these, so when you learn a new compound, learn its reading as a whole.</p>

<h3>Why it matters for reading</h3>
<p>Rendaku is the reason quizzes like this one test words, not single kanji. If you only learned 紙 = かみ, you would read 手紙 as てかみ. If you learned the word 手紙 = てがみ, you would not make that mistake.</p>
<h2>Small っ: when a reading shortens before a consonant</h2>
<p>The small っ (促音 <i>sokuon</i>) is a pause that doubles the next consonant. In compounds it appears where the first kanji's reading would otherwise end in <i>tsu</i>, <i>chi</i>, <i>ku</i> or <i>ki</i>.</p>
<p>When the first kanji has an on'yomi ending in く, き, つ or ち, and the second part starts with a <i>k</i>, <i>s</i>, <i>t</i> or <i>p</i> sound, the ending is often dropped and replaced by っ.</p>
<table>
<thead><tr><th>Word</th><th>Parts</th><th>Reading</th></tr></thead>
<tbody>
<tr><td>学校</td><td>がく + こう</td><td>がっこう gakkou</td></tr>
<tr><td>国家</td><td>こく + か</td><td>こっか kokka</td></tr>
<tr><td>作家</td><td>さく + か</td><td>さっか sakka</td></tr>
<tr><td>一回</td><td>いち + かい</td><td>いっかい ikkai</td></tr>
<tr><td>発表</td><td>はつ + ひょう</td><td>はっぴょう happyou</td></tr>
<tr><td>出発</td><td>しゅつ + はつ</td><td>しゅっぱつ shuppatsu</td></tr>
<tr><td>切手</td><td>きり + て</td><td>きって kitte</td></tr>
</tbody>
</table>
<p>The last row is a kun'yomi example: きり becomes きっ. It is shorter, but the effect is the same.</p>

<h3>When the next sound is h</h3>
<p>If the second part starts with <i>h</i>, the double consonant is usually a <i>p</i>: 一本 いっぽん, 発表 はっぴょう, 出発 しゅっぱつ. This is why counters change shape with the number in front of them.</p>
<table>
<thead><tr><th>Number + 本</th><th>Reading</th></tr></thead>
<tbody>
<tr><td>一本</td><td>いっぽん ippon</td></tr>
<tr><td>二本</td><td>にほん nihon</td></tr>
<tr><td>三本</td><td>さんぼん sanbon</td></tr>
<tr><td>六本</td><td>ろっぽん roppon</td></tr>
<tr><td>八本</td><td>はっぽん happon</td></tr>
</tbody>
</table>

<h3>It does not always happen</h3>
<p>The pattern is common but not automatic. 日本 can be にほん or にっぽん, and both are used. 学生 is がくせい, not がっせい. When in doubt, read the word aloud and check whether you already know it.</p>

<h3>Reading tips</h3>
<ul>
<li>If you see a small っ in a word, the sound before it is the end of the first kanji's reading.</li>
<li>Do not expect the kanji reading list to show every form. 学 is がく in the table; がっ appears only inside words.</li>
</ul>

<h2>Why this matters</h2>
<p>Both changes are the reason quizzes like this one test words, not single kanji. If you only learned 紙 = かみ, you would read 手紙 as てかみ; if you only learned 学 = がく and 校 = こう, you would read 学校 as がくこう. Learn the word, and the sound change comes with it.</p>
<p>Related: <a href="/guide/which-reading/">Which reading do I use?</a> · <a href="/guide/dates/">Japanese dates</a> · <a href="/guide/special-readings/">Special readings</a></p>'''

SPECIAL_BODY = '''<h1>Special readings (jukujikun): words that cannot be split into kanji</h1>
<p>Most compounds can be read one kanji at a time. A smaller group cannot. 今日 is not "now" + "day" read separately but the single word きょう. These are called <b>jukujikun</b> (熟字訓): a reading attached to the whole word rather than to each kanji.</p>

<h2>What the official list says</h2>
<p>The Jōyō Kanji table has an appendix (付表) that lists words whose readings are not built from its kanji readings. It is the best short list of words to learn as wholes. The Ministry of Education's school-stage table includes them too, so they are checked against the same source as the other readings on this site.</p>

<h2>Everyday examples</h2>
<table>
<thead><tr><th>Word</th><th>Reading</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>今日</td><td>きょう kyou</td><td>today</td></tr>
<tr><td>昨日</td><td>きのう kinou</td><td>yesterday</td></tr>
<tr><td>今年</td><td>ことし kotoshi</td><td>this year</td></tr>
<tr><td>大人</td><td>おとな otona</td><td>adult</td></tr>
<tr><td>果物</td><td>くだもの kudamono</td><td>fruit</td></tr>
<tr><td>眼鏡</td><td>めがね megane</td><td>glasses</td></tr>
<tr><td>景色</td><td>けしき keshiki</td><td>scenery</td></tr>
<tr><td>時計</td><td>とけい tokei</td><td>clock, watch</td></tr>
<tr><td>迷子</td><td>まいご maigo</td><td>lost child</td></tr>
<tr><td>七夕</td><td>たなばた tanabata</td><td>the Star Festival</td></tr>
<tr><td>芝生</td><td>しばふ shibafu</td><td>lawn</td></tr>
</tbody>
</table>
<p>The Jōyō appendix also lists 明日 as あす; in everyday speech あした is also used all the time. Both are correct; this site's quiz sentences explain which one a sentence uses.</p>

<h2>People, hands and days</h2>
<p>Several of the most useful special readings involve a person or a number.</p>
<table>
<thead><tr><th>Word</th><th>Reading</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>一人</td><td>ひとり hitori</td><td>one person</td></tr>
<tr><td>二人</td><td>ふたり futari</td><td>two people</td></tr>
<tr><td>下手</td><td>へた heta</td><td>unskilled</td></tr>
<tr><td>上手</td><td>じょうず jouzu</td><td>skilled</td></tr>
<tr><td>一日</td><td>ついたち tsuitachi</td><td>the 1st of the month</td></tr>
<tr><td>二十日</td><td>はつか hatsuka</td><td>the 20th, twenty days</td></tr>
</tbody>
</table>
<p>The last two belong to the date system; see <a href="/guide/dates/">Japanese dates</a> for the whole set.</p>
<p>上手 and 下手 show the idea well. Read as separate kanji, 上 would be じょう and 手 would be しゅ, but the word has its own reading: じょうず. 下手 is へた, not げしゅ. Also note that 下手 can be read しもて when it means "the lower side" or "stage left", so context decides.</p>

<h2>How to learn them</h2>
<ul>
<li><b>Learn the word, never the parts.</b> Splitting 迷子 into 迷 (まよ(う)) and 子 (こ) gives the wrong word; the reading is まいご.</li>
<li><b>Expect kun'yomi-sounding words.</b> Most special readings are native Japanese words that were written with kanji after the fact.</li>
<li><b>Use the quiz.</b> The "Special readings" tab on the home page asks only these words, so you can check yourself.</li>
</ul>
<p>Related: <a href="/guide/which-reading/">Which reading do I use?</a> · <a href="/kanji/sei-life/">生</a> (芝生) · <a href="/kanji/ka-down/">下</a> (下手) · <a href="/kanji/jou-up/">上</a> (上手)</p>'''

guide_page("dates","Japanese Dates: How to Read Days, Months and Weekdays | Kanji Readings Quiz","How to read Japanese dates: the month names, the special readings for the 1st to the 10th, 14th, 20th and 24th, weekdays, and the traps to avoid.",DATES_BODY)
guide_page("sound-changes","Sound Changes in Japanese Readings: Rendaku (手紙) and the Small っ (学校) | Kanji Readings Quiz","How readings change inside compounds: rendaku voicing (手紙 てがみ, 花火 はなび) and the small っ (学校 がっこう, 出発 しゅっぱつ), with the patterns and the exceptions.",RENDAKU_BODY)
guide_page("counters","Japanese Counters: How 本, 匹, 杯, 階 and 人 Change Their Reading | Kanji Readings Quiz","How the reading of Japanese counters changes with the number: 本 (ippon, sanbon), 匹, 杯, 階 and 人, with full tables for 1 to 10 and how many.",COUNTERS_BODY)
guide_page("special-readings","Special Readings (Jukujikun): 今日, 大人, 眼鏡 and More | Kanji Readings Quiz","Words whose reading belongs to the whole word, not to each kanji: 今日, 大人, 眼鏡, 上手 and others from the Jōyō appendix.",SPECIAL_BODY)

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
urls=[("/",1.0)]+[(f"/kanji/{SLUG[m['id']]}/",0.8) for m in meta]+[("/guide/which-reading/",0.7)]+[(f"/guide/{s}/",0.6) for s in ("dates","sound-changes","counters","special-readings")]+[("/sources/",0.5),("/privacy/",0.2)]
open(DIST+"/sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{lastmod[u]}</lastmod><priority>{p}</priority></url>\n" for u,p in urls)+'</urlset>\n')
open(DIST+"/robots.txt","w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
open(DIST+"/favicon.svg","w",encoding="utf8").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#b8452f"/><text x="32" y="46" font-size="40" text-anchor="middle" fill="#fff" font-family="serif">読</text></svg>')
open(DIST+"/.nojekyll","w").write("")
json.dump({"meta":meta,"slug":SLUG,"site":SITE},open(os.path.join(WORK,"_meta.json"),"w"),ensure_ascii=False)
print("pages",len(pages))
