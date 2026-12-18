/* Readings follow the Jōyō Kanji table (常用漢字表, 2010).
   p = the reading of the target kanji inside the word; q:false = shown in table but not quizzed */
const K = [
 {k:"生", id:"sei", gloss:"life, birth, raw",
  on:["セイ","ショウ"],
  kun:["い(きる)","い(かす)","い(ける)","う(まれる)","う(む)","お(う)","は(える)","は(やす)","き","なま"],
  ex:[
   {w:"先生",r:"せんせい",p:"せい",t:"on",m:"teacher"},
   {w:"一生",r:"いっしょう",p:"しょう",t:"on",m:"whole life"},
   {w:"生きる",r:"いきる",p:"い",t:"kun",m:"to live"},
   {w:"生かす",r:"いかす",p:"い",t:"kun",m:"to make use of"},
   {w:"生け花",r:"いけばな",p:"い",t:"kun",m:"flower arranging"},
   {w:"生まれる",r:"うまれる",p:"う",t:"kun",m:"to be born"},
   {w:"生む",r:"うむ",p:"う",t:"kun",m:"to give birth to"},
   {w:"生い立ち",r:"おいたち",p:"お",t:"kun",m:"upbringing"},
   {w:"生える",r:"はえる",p:"は",t:"kun",m:"to grow, sprout"},
   {w:"生やす",r:"はやす",p:"は",t:"kun",m:"to grow (a beard)"},
   {w:"生地",r:"きじ",p:"き",t:"kun",m:"fabric; dough"},
   {w:"生ビール",r:"なまビール",p:"なま",t:"kun",m:"draft beer"}],
  sp:[
   {w:"芝生",r:"しばふ",m:"lawn",wrong:["しばせい","しばなま","しばう"]},
   {w:"生憎",r:"あいにく",m:"unfortunately",wrong:["せいぞう","なまにく","いきにく"]}]},
 {k:"下", id:"ka", gloss:"down, below",
  on:["カ","ゲ"],
  kun:["した","しも","もと","さ(げる)","さ(がる)","くだ(る)","くだ(す)","くだ(さる)","お(ろす)","お(りる)"],
  ex:[
   {w:"地下",r:"ちか",p:"か",t:"on",m:"underground"},
   {w:"下水",r:"げすい",p:"げ",t:"on",m:"sewage"},
   {w:"机の下",r:"つくえのした",p:"した",t:"kun",m:"under the desk"},
   {w:"川下",r:"かわしも",p:"しも",t:"kun",m:"downstream"},
   {w:"法の下",r:"ほうのもと",p:"もと",t:"kun",m:"under the law",q:false},
   {w:"下げる",r:"さげる",p:"さ",t:"kun",m:"to lower"},
   {w:"下がる",r:"さがる",p:"さ",t:"kun",m:"to go down, drop"},
   {w:"下る",r:"くだる",p:"くだ",t:"kun",m:"to descend"},
   {w:"下す",r:"くだす",p:"くだ",t:"kun",m:"to hand down (a decision)"},
   {w:"下さい",r:"ください",p:"くだ",t:"kun",m:"please (give me)"},
   {w:"下ろす",r:"おろす",p:"お",t:"kun",m:"to take down, withdraw"},
   {w:"下りる",r:"おりる",p:"お",t:"kun",m:"to go down, get off"}],
  sp:[
   {w:"下手",r:"へた",m:"unskillful",wrong:["げしゅ","かしゅ","したしゅ"]}]},
 {k:"明", id:"mei", gloss:"bright, clear",
  on:["メイ","ミョウ"],
  kun:["あか(り)","あか(るい)","あか(るむ)","あか(らむ)","あき(らか)","あ(ける)","あ(く)","あ(くる)","あ(かす)"],
  ex:[
   {w:"説明",r:"せつめい",p:"めい",t:"on",m:"explanation"},
   {w:"光明",r:"こうみょう",p:"みょう",t:"on",m:"light, hope"},
   {w:"明かり",r:"あかり",p:"あか",t:"kun",m:"a light, lamp"},
   {w:"明るい",r:"あかるい",p:"あか",t:"kun",m:"bright"},
   {w:"明らか",r:"あきらか",p:"あき",t:"kun",m:"clear, obvious"},
   {w:"夜明け",r:"よあけ",p:"あ",t:"kun",m:"dawn"},
   {w:"明くる日",r:"あくるひ",p:"あ",t:"kun",m:"the next day"},
   {w:"明かす",r:"あかす",p:"あ",t:"kun",m:"to reveal"}],
  sp:[
   {w:"明日",r:"あした",m:"tomorrow (everyday speech)",wrong:["あけひ","めいにち","あかひ"]}]},
 {k:"上", id:"jou", gloss:"up, above",
  on:["ジョウ","ショウ"],
  kun:["うえ","うわ","かみ","あ(げる)","あ(がる)","のぼ(る)","のぼ(せる)","のぼ(す)"],
  ex:[
   {w:"以上",r:"いじょう",p:"じょう",t:"on",m:"or more; that's all"},
   {w:"屋上",r:"おくじょう",p:"じょう",t:"on",m:"rooftop"},
   {w:"上人",r:"しょうにん",p:"しょう",t:"on",m:"Buddhist saint"},
   {w:"机の上",r:"つくえのうえ",p:"うえ",t:"kun",m:"on the desk"},
   {w:"上着",r:"うわぎ",p:"うわ",t:"kun",m:"jacket"},
   {w:"川上",r:"かわかみ",p:"かみ",t:"kun",m:"upstream"},
   {w:"上げる",r:"あげる",p:"あ",t:"kun",m:"to raise; to give"},
   {w:"上がる",r:"あがる",p:"あ",t:"kun",m:"to rise, go up"},
   {w:"上る",r:"のぼる",p:"のぼ",t:"kun",m:"to climb, go up"}],
  sp:[]},
 {k:"分", id:"bun", gloss:"part, minute, understand",
  on:["ブン","フン","ブ"],
  kun:["わ(ける)","わ(かれる)","わ(かる)","わ(かつ)"],
  ex:[
   {w:"自分",r:"じぶん",p:"ぶん",t:"on",m:"oneself"},
   {w:"分野",r:"ぶんや",p:"ぶん",t:"on",m:"field, area"},
   {w:"十五分",r:"じゅうごふん",p:"ふん",t:"on",m:"fifteen minutes"},
   {w:"分厚い",r:"ぶあつい",p:"ぶ",t:"on",m:"thick"},
   {w:"分ける",r:"わける",p:"わ",t:"kun",m:"to divide"},
   {w:"分かれる",r:"わかれる",p:"わ",t:"kun",m:"to split, branch"},
   {w:"分かる",r:"わかる",p:"わ",t:"kun",m:"to understand"},
   {w:"分かち合う",r:"わかちあう",p:"わ",t:"kun",m:"to share"}],
  sp:[]},
 {k:"重", id:"juu", gloss:"heavy, layer",
  on:["ジュウ","チョウ"],
  kun:["え","おも(い)","かさ(ねる)","かさ(なる)"],
  ex:[
   {w:"体重",r:"たいじゅう",p:"じゅう",t:"on",m:"body weight"},
   {w:"貴重",r:"きちょう",p:"ちょう",t:"on",m:"precious"},
   {w:"慎重",r:"しんちょう",p:"ちょう",t:"on",m:"careful"},
   {w:"八重",r:"やえ",p:"え",t:"kun",m:"eightfold; double-flowered"},
   {w:"重い",r:"おもい",p:"おも",t:"kun",m:"heavy"},
   {w:"重ねる",r:"かさねる",p:"かさ",t:"kun",m:"to stack"},
   {w:"重なる",r:"かさなる",p:"かさ",t:"kun",m:"to overlap"}],
  sp:[]},
 {k:"強", id:"kyou", gloss:"strong, force",
  on:["キョウ","ゴウ"],
  kun:["つよ(い)","つよ(まる)","つよ(める)","し(いる)"],
  ex:[
   {w:"勉強",r:"べんきょう",p:"きょう",t:"on",m:"study"},
   {w:"強化",r:"きょうか",p:"きょう",t:"on",m:"strengthening"},
   {w:"強引",r:"ごういん",p:"ごう",t:"on",m:"pushy, forcible"},
   {w:"強盗",r:"ごうとう",p:"ごう",t:"on",m:"robbery"},
   {w:"強い",r:"つよい",p:"つよ",t:"kun",m:"strong"},
   {w:"強まる",r:"つよまる",p:"つよ",t:"kun",m:"to get stronger"},
   {w:"強める",r:"つよめる",p:"つよ",t:"kun",m:"to strengthen"},
   {w:"強いる",r:"しいる",p:"し",t:"kun",m:"to force"}],
  sp:[]},
 {k:"行", id:"kou", gloss:"go, conduct",
  on:["コウ","ギョウ","アン"],
  kun:["い(く)","ゆ(く)","おこな(う)"],
  ex:[
   {w:"銀行",r:"ぎんこう",p:"こう",t:"on",m:"bank"},
   {w:"旅行",r:"りょこう",p:"こう",t:"on",m:"trip"},
   {w:"行列",r:"ぎょうれつ",p:"ぎょう",t:"on",m:"line, queue"},
   {w:"行脚",r:"あんぎゃ",p:"あん",t:"on",m:"pilgrimage on foot"},
   {w:"行く",r:"いく",p:"い",t:"kun",m:"to go (also read ゆく)"},
   {w:"行う",r:"おこなう",p:"おこな",t:"kun",m:"to carry out"}],
  sp:[
   {w:"行方",r:"ゆくえ",m:"whereabouts",wrong:["こうほう","こうがた","ぎょうほう"]}]},
 {k:"後", id:"go", gloss:"after, behind",
  on:["ゴ","コウ"],
  kun:["のち","うし(ろ)","あと","おく(れる)"],
  ex:[
   {w:"午後",r:"ごご",p:"ご",t:"on",m:"afternoon, p.m."},
   {w:"最後",r:"さいご",p:"ご",t:"on",m:"the last"},
   {w:"後半",r:"こうはん",p:"こう",t:"on",m:"second half"},
   {w:"後悔",r:"こうかい",p:"こう",t:"on",m:"regret"},
   {w:"後ほど",r:"のちほど",p:"のち",t:"kun",m:"later on"},
   {w:"後ろ",r:"うしろ",p:"うし",t:"kun",m:"behind"},
   {w:"後で",r:"あとで",p:"あと",t:"kun",m:"later"},
   {w:"後れる",r:"おくれる",p:"おく",t:"kun",m:"to fall behind"}],
  sp:[]},
 {k:"合", id:"gou", gloss:"fit, join, match",
  on:["ゴウ","ガッ","カッ"],
  kun:["あ(う)","あ(わす)","あ(わせる)"],
  ex:[
   {w:"合格",r:"ごうかく",p:"ごう",t:"on",m:"passing (an exam)"},
   {w:"都合",r:"つごう",p:"ごう",t:"on",m:"convenience, circumstances"},
   {w:"合唱",r:"がっしょう",p:"がっ",t:"on",m:"chorus"},
   {w:"合宿",r:"がっしゅく",p:"がっ",t:"on",m:"training camp"},
   {w:"合戦",r:"かっせん",p:"かっ",t:"on",m:"battle"},
   {w:"合羽",r:"かっぱ",p:"かっ",t:"on",m:"raincoat"},
   {w:"合う",r:"あう",p:"あ",t:"kun",m:"to fit, to match"},
   {w:"合わす",r:"あわす",p:"あわ",t:"kun",m:"to join, to match"},
   {w:"合わせる",r:"あわせる",p:"あわ",t:"kun",m:"to combine, to adjust"}],
  sp:[]},
 {k:"女", id:"jo", gloss:"woman",
  on:["ジョ","ニョ","ニョウ"],
  kun:["おんな","め"],
  ex:[
   {w:"女性",r:"じょせい",p:"じょ",t:"on",m:"woman"},
   {w:"長女",r:"ちょうじょ",p:"じょ",t:"on",m:"eldest daughter"},
   {w:"天女",r:"てんにょ",p:"にょ",t:"on",m:"celestial maiden"},
   {w:"女房",r:"にょうぼう",p:"にょう",t:"on",m:"wife (casual)"},
   {w:"女の子",r:"おんなのこ",p:"おんな",t:"kun",m:"girl"},
   {w:"女神",r:"めがみ",p:"め",t:"kun",m:"goddess"}],
  sp:[
   {w:"乙女",r:"おとめ",m:"maiden",wrong:["おつじょ","おとじょ","いつめ"]}]},
 {k:"白", id:"haku", gloss:"white",
  on:["ハク","ビャク"],
  kun:["しろ","しら","しろ(い)"],
  ex:[
   {w:"白紙",r:"はくし",p:"はく",t:"on",m:"blank paper"},
   {w:"空白",r:"くうはく",p:"はく",t:"on",m:"blank space"},
   {w:"白夜",r:"びゃくや",p:"びゃく",t:"on",m:"midnight sun (also はくや)",q:false},
   {w:"白黒",r:"しろくろ",p:"しろ",t:"kun",m:"black and white"},
   {w:"白い",r:"しろい",p:"しろ",t:"kun",m:"white"},
   {w:"白雪",r:"しらゆき",p:"しら",t:"kun",m:"white snow"}],
  sp:[
   {w:"白髪",r:"しらが",m:"gray hair (everyday speech)",wrong:["しろかみ","しろが","はくが"]}]},
 {k:"大", id:"dai", gloss:"big",
  on:["ダイ","タイ"],
  kun:["おお","おお(きい)","おお(いに)"],
  ex:[
   {w:"大学",r:"だいがく",p:"だい",t:"on",m:"university"},
   {w:"大切",r:"たいせつ",p:"たい",t:"on",m:"important"},
   {w:"大会",r:"たいかい",p:"たい",t:"on",m:"tournament"},
   {w:"大雨",r:"おおあめ",p:"おお",t:"kun",m:"heavy rain"},
   {w:"大きい",r:"おおきい",p:"おお",t:"kun",m:"big"},
   {w:"大いに",r:"おおいに",p:"おお",t:"kun",m:"greatly"}],
  sp:[
   {w:"大人",r:"おとな",m:"adult",wrong:["おおひと","おおにん","だいびと"]},
   {w:"大和",r:"やまと",m:"Yamato (old name of Japan)",wrong:["おおわ","たいわ","おおなご"]}]},
 {k:"食", id:"shoku", gloss:"eat, meal, food",
  on:["ショク","ジキ"],
  kun:["く(う)","く(らう)","た(べる)"],
  ex:[
   {w:"食事",r:"しょくじ",p:"しょく",t:"on",m:"meal"},
   {w:"食堂",r:"しょくどう",p:"しょく",t:"on",m:"cafeteria, dining hall"},
   {w:"朝食",r:"ちょうしょく",p:"しょく",t:"on",m:"breakfast"},
   {w:"断食",r:"だんじき",p:"じき",t:"on",m:"fasting"},
   {w:"食う",r:"くう",p:"く",t:"kun",m:"to eat (blunt, casual)"},
   {w:"食らう",r:"くらう",p:"くら",t:"kun",m:"to eat; to receive (a blow)"},
   {w:"食べる",r:"たべる",p:"た",t:"kun",m:"to eat"}],
  sp:[]},
 {k:"日", id:"nichi", gloss:"day, sun",
  on:["ニチ","ジツ"],
  kun:["ひ","か"],
  ex:[
   {w:"毎日",r:"まいにち",p:"にち",t:"on",m:"every day"},
   {w:"平日",r:"へいじつ",p:"じつ",t:"on",m:"weekday"},
   {w:"朝日",r:"あさひ",p:"ひ",t:"kun",m:"morning sun"},
   {w:"日帰り",r:"ひがえり",p:"ひ",t:"kun",m:"day trip"},
   {w:"三日",r:"みっか",p:"か",t:"kun",m:"three days; the 3rd",q:false}],
  sp:[
   {w:"今日",r:"きょう",m:"today",wrong:["いまひ","こんび","いまにち"]},
   {w:"明日",r:"あした",m:"tomorrow (everyday speech)",wrong:["あけひ","めいにち","あかひ"]}]},
 {k:"人", id:"jin", gloss:"person",
  on:["ジン","ニン"],
  kun:["ひと"],
  ex:[
   {w:"日本人",r:"にほんじん",p:"じん",t:"on",m:"Japanese person"},
   {w:"外国人",r:"がいこくじん",p:"じん",t:"on",m:"foreigner"},
   {w:"三人",r:"さんにん",p:"にん",t:"on",m:"three people"},
   {w:"人形",r:"にんぎょう",p:"にん",t:"on",m:"doll"},
   {w:"人柄",r:"ひとがら",p:"ひと",t:"kun",m:"personality"}],
  sp:[
   {w:"大人",r:"おとな",m:"adult",wrong:["おおひと","おおにん","だいびと"]},
   {w:"一人",r:"ひとり",m:"one person; alone",wrong:["いちじん","ひとじん","いちびと"]}]},
 {k:"角", id:"kaku", gloss:"corner, horn, angle",
  on:["カク"],
  kun:["かど","つの"],
  ex:[
   {w:"三角",r:"さんかく",p:"かく",t:"on",m:"triangle"},
   {w:"角度",r:"かくど",p:"かく",t:"on",m:"angle"},
   {w:"街角",r:"まちかど",p:"かど",t:"kun",m:"street corner"},
   {w:"曲がり角",r:"まがりかど",p:"かど",t:"kun",m:"turning corner"},
   {w:"牛の角",r:"うしのつの",p:"つの",t:"kun",m:"a cow's horn"}],
  sp:[]}
];

/* ---------- kana → Hepburn romaji ---------- */
const MAP={"きゃ":"kya","きゅ":"kyu","きょ":"kyo","しゃ":"sha","しゅ":"shu","しょ":"sho","ちゃ":"cha","ちゅ":"chu","ちょ":"cho","にゃ":"nya","にゅ":"nyu","にょ":"nyo","ひゃ":"hya","ひゅ":"hyu","ひょ":"hyo","みゃ":"mya","みゅ":"myu","みょ":"myo","りゃ":"rya","りゅ":"ryu","りょ":"ryo","ぎゃ":"gya","ぎゅ":"gyu","ぎょ":"gyo","じゃ":"ja","じゅ":"ju","じょ":"jo","びゃ":"bya","びゅ":"byu","びょ":"byo","ぴゃ":"pya","ぴゅ":"pyu","ぴょ":"pyo",
"あ":"a","い":"i","う":"u","え":"e","お":"o","か":"ka","き":"ki","く":"ku","け":"ke","こ":"ko","さ":"sa","し":"shi","す":"su","せ":"se","そ":"so","た":"ta","ち":"chi","つ":"tsu","て":"te","と":"to","な":"na","に":"ni","ぬ":"nu","ね":"ne","の":"no","は":"ha","ひ":"hi","ふ":"fu","へ":"he","ほ":"ho","ま":"ma","み":"mi","む":"mu","め":"me","も":"mo","や":"ya","ゆ":"yu","よ":"yo","ら":"ra","り":"ri","る":"ru","れ":"re","ろ":"ro","わ":"wa","を":"o","ん":"n","が":"ga","ぎ":"gi","ぐ":"gu","げ":"ge","ご":"go","ざ":"za","じ":"ji","ず":"zu","ぜ":"ze","ぞ":"zo","だ":"da","ぢ":"ji","づ":"zu","で":"de","ど":"do","ば":"ba","び":"bi","ぶ":"bu","べ":"be","ぼ":"bo","ぱ":"pa","ぴ":"pi","ぷ":"pu","ぺ":"pe","ぽ":"po"};
function toHira(s){return s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60))}
function romaji(s){
  s=toHira(s.replace(/[()（）]/g,""));let out="",i=0,dbl=false;
  while(i<s.length){
    const c=s[i];
    if(c==="っ"){dbl=true;i++;continue}
    if(c==="ー"){out+=out.slice(-1);i++;continue}
    let r=MAP[s.slice(i,i+2)],step=2;
    if(!r){r=MAP[c]??c;step=1}
    if(dbl){out+=(r.startsWith("ch")?"t":r[0]);dbl=false}
    out+=r;i+=step;
  }
  return out;
}
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mark=(w,k)=>{const i=w.indexOf(k);return i<0?esc(w):esc(w.slice(0,i))+"<b>"+k+"</b>"+esc(w.slice(i+1))};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- study sheet ---------- */
const PAGE=window.PAGE||{kanji:null,url:""};
const SLUG={"sei": "sei-life", "ka": "ka-down", "mei": "mei-bright", "jou": "jou-up", "bun": "bun-part", "juu": "juu-heavy", "kyou": "kyou-strong", "kou": "kou-go", "go": "go-after", "jo": "jo-woman", "haku": "haku-white", "dai": "dai-big", "nichi": "nichi-day", "jin": "jin-person", "kaku": "kaku-corner", "gou": "gou-fit", "shoku": "shoku-eat"};
let cur=PAGE.kanji?K.find(x=>x.id===PAGE.kanji):null, mode=cur?"this":"all";
const $=id=>document.getElementById(id);
$("index").innerHTML=K.map(x=>`<a href="/kanji/${SLUG[x.id]}/" id="idx-${x.id}" lang="en" aria-label="${x.k}, ${x.gloss}: ${x.on.length+x.kun.length} readings"${cur&&cur===x?' aria-current="page"':""}><span lang="ja">${x.k}</span><small aria-hidden="true">${x.on.length+x.kun.length}</small></a>`).join("");

function renderExamples(){
  const el=$("examples"); if(!el||!cur)return;
  const list=POOL[cur.k]||[]; if(!list.length){el.innerHTML="";return}
  const order=[];list.forEach(it=>{if(!order.includes(it.g))order.push(it.g)});
  const groups=order.map(g=>{
    const its=list.filter(it=>it.g===g);
    const head=g==="sp"?"Special readings (read as a whole word)":`${g} · ${romaji(g)}`;
    const lis=its.map(it=>`<li class="ex"><p class="ex-s" lang="ja">${esc(it.s).replace("{}",`<mark>${esc(it.w)}</mark>`)}</p><p class="ex-r"><span lang="ja">${esc(it.w)} = ${esc(it.r)}</span> · ${romaji(it.r)}</p><p class="ex-en">${esc(it.en)}</p>${explain(it,false)}</li>`).join("");
    return `<h3 lang="ja">${head}</h3><ol class="ex-list">${lis}</ol>`}).join("");
  el.innerHTML=`<h2>Example sentences with ${cur.k}</h2><p class="lede">${list.length} sentences with the answer shown, grouped by the reading of the highlighted word. The quiz above draws from the same sentences, so you can come back here to check what you missed.</p>${groups}`;
}

function renderSheet(){
  const x=cur,n=x.on.length+x.kun.length;
  const chips=a=>a.map(r=>`<span class="chip">${r}<i>${romaji(r)}</i></span>`).join("");
  const rows=x.ex.map(e=>`<tr class="t-${e.t}"><td class="w">${mark(e.w,x.k)}</td><td class="r">${e.r}<i>${romaji(e.r)}</i></td><td><span class="pill ${e.t}">${e.t==="on"?"On":"Kun"}</span></td><td>${esc(e.m)}</td></tr>`).join("")
   + x.sp.map(e=>`<tr class="t-sp"><td class="w">${mark(e.w,x.k)}</td><td class="r">${e.r}<i>${romaji(e.r)}</i></td><td><span class="pill sp">Special</span></td><td>${esc(e.m)}</td></tr>`).join("");
  $("sheet").innerHTML=`
   <div><div class="big" aria-hidden="true">${x.k}</div><p class="big-cap">${esc(x.gloss)}</p></div>
   <div class="info">
     <h1 class="sheet-title">How to read ${x.k}: ${n} readings with examples</h1>
     <p class="lede">The Jōyō Kanji table lists ${n} readings for ${x.k}. Which one you use depends on the word it sits in, so learn the words below and the reading comes with them.</p>
     <div class="rd">
       <div class="rd-row on"><span class="rd-label">On'yomi</span><div class="chips">${chips(x.on)}</div></div>
       <div class="rd-row kun"><span class="rd-label">Kun'yomi</span><div class="chips">${chips(x.kun)}</div></div>
     </div>
     <div class="tbl-wrap"><table><thead><tr><th>Word</th><th>Reading</th><th>Type</th><th>Meaning</th></tr></thead><tbody>${rows}</tbody></table></div>
     ${x.sp.length?`<p class="note">Special readings (jukujikun) are read as a whole word, so you can't split them by character.</p>`:""}
     ${TIPS[x.k]?`<div class="tips"><h2>How to tell which reading of ${x.k} to use</h2><ul>${TIPS[x.k].map(t=>`<li>${t}</li>`).join("")}</ul></div>`:""}
     ${SEEN[x.k]?`<p class="seen"><b>Seen in Japan</b>${SEEN[x.k]}</p>`:""}
   </div>`;
}

/* ---------- quiz ---------- */
const ROUND=10;let qs=[],qi=0,score=0,missed=[];
function buildQ(x,e){
  if(e.wrong) return {k:x.k,w:e.w,m:e.m,ans:e.r,full:e.r,sp:true,opts:shuffle([e.r,...e.wrong])};
  const pool=[...new Set(x.ex.filter(o=>o.q!==false).map(o=>o.p))].filter(p=>p!==e.p);
  return {k:x.k,w:e.w,m:e.m,ans:e.p,full:e.r,sp:false,opts:shuffle([e.p,...shuffle(pool).slice(0,3)])};
}
function newRound(){
  let items=[];
  const add=(x,list)=>list.forEach(e=>items.push(buildQ(x,e)));
  if(mode==="this"){add(cur,cur.ex.filter(e=>e.q!==false));add(cur,cur.sp)}
  else if(mode==="all"){K.forEach(x=>add(x,x.ex.filter(e=>e.q!==false)))}
  else{const seen=new Set();K.forEach(x=>x.sp.forEach(e=>{if(!seen.has(e.w)){seen.add(e.w);add(x,[e])}}))}
  qs=shuffle(items).slice(0,ROUND);qi=0;score=0;missed=[];
  $("quizTitle").textContent=mode==="this"?`Quiz: ${cur.k}`:mode==="all"?"Quiz: all kanji":"Quiz: special readings";
  renderQ();
}
function renderQ(){
  if(qi>=qs.length)return renderResult();
  const q=qs[qi];
  $("card").innerHTML=`
   <div class="meta"><span>Question ${qi+1} / ${qs.length}</span><span>Score ${score}</span></div>
   <div class="bar"><div style="width:${qi/qs.length*100}%"></div></div>
   <div class="prompt">
     <span class="q">${q.sp?"How is this whole word read?":`How is <b style="font-family:var(--f-kanji)">${q.k}</b> read in this word?`}</span>
     <span class="word">${q.sp?esc(q.w):mark(q.w,q.k)}</span>
     <span class="hint">${esc(q.m)}</span>
   </div>
   <div class="opts">${q.opts.map((o,i)=>`<button id="opt-${i}" data-v="${o}">${o}<i>${romaji(o)}</i></button>`).join("")}</div>
   <div class="fb" id="fb" aria-live="polite"></div>`;
  $("card").querySelector(".opts").addEventListener("click",answer);
}
function answer(e){
  const b=e.target.closest("button");if(!b||b.disabled)return;
  const q=qs[qi],ok=b.dataset.v===q.ans;
  $("card").querySelectorAll(".opts button").forEach(x=>{x.disabled=true;if(x.dataset.v===q.ans)x.classList.add("right")});
  if(ok)score++;else{b.classList.add("wrong");missed.push(q)}
  $("fb").innerHTML=`<strong class="${ok?"ok":"ng"}">${ok?"Correct.":"Not quite."}</strong> <span class="ans">${esc(q.w)} = ${q.full}</span> <span style="font-family:var(--f-mono);font-size:.8rem;color:var(--muted)">${romaji(q.full)}</span>
   <div style="margin-top:12px"><button class="next" id="nextBtn">${qi+1<qs.length?"Next question":"See results"}</button></div>`;
  $("nextBtn").addEventListener("click",()=>{qi++;renderQ()});
  $("nextBtn").focus();
}
function renderResult(){
  $("card").innerHTML=`<div class="result">
    <span class="q" style="color:var(--muted)">Round complete</span>
    <span class="score">${score} / ${qs.length}</span>
    ${missed.length?`<p class="note">Review these words:</p><ul class="missed">${missed.map(q=>`<li><span>${esc(q.w)}</span>${q.full}</li>`).join("")}</ul>`:`<p class="note">No mistakes. Try another kanji or the special readings.</p>`}
    <button class="next" id="againBtn">Play again</button></div>`;
  $("againBtn").addEventListener("click",newRound);
}
$("quizModes").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;mode=b.dataset.mode;
  $("quizModes").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));newRound();
});


/* ---------- reading tips and real-world sightings ---------- */
const TIPS={
 "生":["In two-kanji words, セイ is the most common (先生, 学生). ショウ appears in a smaller set (一生, and 誕生 たんじょう, where it softens to じょう).",
      "なま means raw, live or unprocessed: 生ビール, 生卵, 生放送.",
      "With hiragana after it, it's a verb: 生きる, 生かす and 生ける use い; 生まれる and 生む use う; 生える and 生やす use は."],
 "下":["カ and ゲ appear in compounds. カ often means below or under (地下, 以下); ゲ is common in words about getting off or going down (下車, 下山). Learn each word.",
      "On its own, 下 is した (under). しも is mostly found in set words such as 川下.",
      "Verb pairs: 下げる / 下がる (lower / drop), 下る / 下す (descend / hand down), 下りる / 下ろす (get off / take down). ください comes from 下さる."],
 "明":["メイ covers most compounds (説明, 明確). ミョウ is rarer (光明, 明晩).",
      "Words with hiragana after the kanji use kun'yomi: 明るい, 明らか, 明ける.",
      "明日 is special: あした in everyday speech, あす when a little formal, みょうにち when very formal."],
 "上":["ジョウ covers most compounds (以上, 屋上). ショウ is rare (上人).",
      "On its own, 上 is うえ. As the first part of a word it is often うわ (上着, 上履き).",
      "Verbs: 上げる / 上がる (raise / rise) use あ; 上る (climb, go up) uses のぼ."],
 "分":["ブン means part or share (自分, 半分).",
      "フン means minutes, and it shifts after some numbers: 一分 いっぷん, 三分 さんぷん.",
      "十分 is a classic trap: じゅっぷん means ten minutes, じゅうぶん means enough.",
      "分かる (understand) and 分ける (divide) both use わ."],
 "重":["ジュウ is the main on'yomi (体重, 重要). チョウ appears in words about value or care (貴重, 慎重, 尊重).",
      "え means fold or layer after a number (八重, 一重). 二重 can be にじゅう (double) or ふたえ (two layers, double eyelid).",
      "重い (heavy) uses おも; 重ねる / 重なる (stack / overlap) use かさ."],
 "強":["キョウ is the default in compounds (勉強, 強力).",
      "ゴウ appears in a few words about force: 強引, 強盗, 強情.",
      "つよ is for strength (強い, 強める, 強まる); 強いる (しいる) means to force someone."],
 "行":["コウ is the most common: travel and action (旅行, 行動) and banks (銀行).",
      "ギョウ is for lines and events: 行列 (queue), 行事 (event).",
      "アン is rare: 行脚, 行灯 (paper lantern).",
      "行く is usually いく; ゆく appears in some set phrases and on train boards (東京行き)."],
 "後":["ゴ means after, in time: 午後, 最後, 食後.",
      "コウ is for the later or rear part: 後半, 後輩.",
      "あと (after, later) and のち (later, more formal) are about time; うしろ is about space (behind).",
      "後れる (fall behind) is usually written 遅れる."],
 "女":["ジョ is standard in compounds (女性, 長女).",
      "ニョ and ニョウ are rare and mostly in older words (天女, 女房).",
      "On its own, 女 is おんな. め appears in a few set words (女神)."],
 "白":["ハク is used in most compounds (白紙, 空白).",
      "ビャク is rare (白夜, which can also be read はくや).",
      "しろ is the colour on its own (白, 白い); しら starts some words (白雪, 白髪 しらが)."],
 "大":["ダイ and タイ both appear in compounds with no reliable rule: 大学 だいがく but 大会 たいかい. Learn them word by word.",
      "おお is the native prefix: 大雨, 大きい, 大盛り.",
      "大人 (おとな) is a special reading of the whole word."],
 "日":["Dates are the trap: the 1st to 10th, the 14th, 20th and 24th use special forms (ついたち, ふつか, みっか … はつか). Other dates use にち (十一日 じゅういちにち).",
      "曜日 is always ようび, with ひ softened to び: 日曜日 にちようび.",
      "In compounds, にち is most common (毎日); じつ appears in some (平日, 休日).",
      "On its own, 日 is ひ (day, sun)."],
 "人":["Nationality or origin uses じん: 日本人, アメリカ人.",
      "Counting people uses にん (三人, 四人 よにん), except 一人 ひとり and 二人 ふたり.",
      "On its own, 人 is ひと. After another word it often softens to びと (恋人 こいびと, 人々 ひとびと)."],
 "合":["ゴウ is the main on'yomi (合格, 都合, 合流). ガッ appears in 合唱, 合宿 and 合併; カッ is rare (合戦, 合羽).",
      "あう means to fit, match or meet (間に合う, 意見が合う). あわせる means to put together or adjust (力を合わせる).",
      "After another word, 合い is read あい: 話し合い, 知り合い. The word 場合 is ばあい."],
 "食":["ショク is the usual on'yomi (食事, 食堂, 外食). ジキ is rare, as in 断食.",
      "たべる is the everyday verb. くう and くらう are blunt and casual.",
      "食 also means a kind of meal or food: 朝食, 和食, 洋食."],
 "角":["カク is used in compounds, often about angles and shapes (三角, 角度).",
      "かど is a corner you can turn or bump into (街角, 机の角).",
      "つの is an animal's horn (牛の角). On its own, 角 can be either かど or つの, so context decides."]
};
const SEEN={
 "生":"Izakaya menus: 生ビール, and the classic order 生ひとつ (nama hitotsu, one draft beer).",
 "上":"Train platforms: 上り (nobori) trains head toward Tokyo or the main city.",
 "下":"Train platforms: 下り (kudari) trains head away from Tokyo or the main city.",
 "女":"Bathhouse curtains: 女湯 (onna-yu) is the women's bath.",
 "強":"Fan, air conditioner and microwave buttons: 強 (kyou, strong), 中 (chuu), 弱 (jaku, weak).",
 "日":"Shop doors: 本日休業 (honjitsu kyuugyou) means closed today.",
 "分":"Cup noodle lids: 3分 is sanpun, three minutes.",
 "大":"Restaurants: 大盛り (oomori) is a large serving.",
 "人":"Menus: 2人前 (ni-nin-mae) is a portion for two people.",
 "白":"Supermarkets: 白菜 (hakusai, napa cabbage) and 白米 (hakumai, white rice).",
 "合":"Key-cutting shops: 合鍵 (aikagi) is a duplicate key.",
 "食":"Restaurants: 食べ放題 (tabe-houdai) is all-you-can-eat, and 食券 (shokken) is a meal ticket bought from a machine.",
 "角":"Apartment listings: 角部屋 (kado-beya) is a corner unit.",
 "重":"Temples and shrines: 重要文化財 (juuyou bunkazai), Important Cultural Property.",
 "明":"Tokyo: 明治神宮 (Meiji Jingu), the Meiji Shrine.",
 "行":"Train destination boards: 東京行き (Tokyo-yuki), bound for Tokyo.",
 "後":"Shops and online stores: 後払い (atobarai), pay later."
};

/* ---------- sentence challenge ----------
   Each round draws 5 short sentences at random, preferring different readings.
   s = sentence with {} where the target word goes, w = target word, r = reading,
   g = how the kanji itself is read (used to vary the round), x = three readings that are wrong here,
   also = another correct reading, never offered as an option, shown with the reason; note = why a look-alike reading doesn't fit */
const SHARE_URL=PAGE.url||location.href.split("#")[0];
const ROUND_N=5;
const POOL={
 "生":[
  {s:"{}に質問してもいいですか。",w:"先生",r:"せんせい",g:"せい",x:["せんしょう","せんなま","せんいき"],en:"Can I ask the teacher a question?"},
  {s:"弟は{}です。",w:"大学生",r:"だいがくせい",g:"せい",x:["だいがくしょう","だいがくなま","だいがくいき"],en:"My younger brother is a university student."},
  {s:"このご恩は{}忘れません。",w:"一生",r:"いっしょう",g:"しょう",x:["いちなま","いちせい","いちいき"],en:"I'll never forget your kindness as long as I live."},
  {s:"来週は母の{}だ。",w:"誕生日",r:"たんじょうび",g:"じょう",x:["たんせいび","たんしょうび","たんなまび"],en:"Next week is my mother's birthday."},
  {s:"とりあえず{}を二つください。",w:"生ビール",r:"なまビール",g:"なま",x:["せいビール","いきビール","きビール"],en:"Two draft beers to start with, please."},
  {s:"この番組は{}だ。",w:"生放送",r:"なまほうそう",g:"なま",x:["せいほうそう","しょうほうそう","いきほうそう"],en:"This show is broadcast live."},
  {s:"祖父は百歳まで{}。",w:"生きた",r:"いきた",g:"い",x:["うきた","はきた","なまきた"],en:"My grandfather lived to be 100."},
  {s:"私は東京で{}。",w:"生まれた",r:"うまれた",g:"う",x:["いまれた","はまれた","なまれた"],en:"I was born in Tokyo."},
  {s:"庭に雑草が{}きた。",w:"生えて",r:"はえて",g:"は",x:["うえて","いえて","なまえて"],en:"Weeds have started coming up in the garden."},
  {s:"父はひげを{}いる。",w:"生やして",r:"はやして",g:"は",x:["いやして","うやして","なやして"],en:"My father has a beard."},
  {s:"パンの{}をこねる。",w:"生地",r:"きじ",g:"き",x:["いきじ","うじ","はじ"],note:"せいち (birthplace) is a different word written the same way.",en:"I knead the bread dough."},
  {s:"公園の{}で昼寝をした。",w:"芝生",r:"しばふ",g:"sp",x:["しばせい","しばなま","しばき"],en:"I took a nap on the grass in the park."},
  {s:"{}、今日は休みです。",w:"生憎",r:"あいにく",g:"sp2",x:["せいぞう","なまにく","いきにく"],en:"Unfortunately, we're closed today."}],
 "日":[
  {s:"{}六時に起きる。",w:"毎日",r:"まいにち",g:"にち",x:["まいひ","まいじつ","まいか"],en:"I get up at six every day."},
  {s:"{}は仕事で忙しい。",w:"平日",r:"へいじつ",g:"じつ",x:["へいにち","へいひ","へいび"],en:"I'm busy with work on weekdays."},
  {s:"{}は休業です。",w:"本日",r:"ほんじつ",g:"じつ",x:["ほんにち","ほんひ","ほんび"],en:"We're closed today."},
  {s:"{}に映画を見た。",w:"日曜日",r:"にちようび",g:"び",x:["ひようび","にちようにち","じつようひ"],en:"I saw a movie on Sunday."},
  {s:"今日は{}が強い。",w:"日差し",r:"ひざし",g:"ひ",x:["にちざし","じつざし","かざし"],en:"The sunlight is strong today."},
  {s:"{}を見に海へ行った。",w:"朝日",r:"あさひ",g:"ひ",x:["あさにち","あさか","あさじつ"],en:"I went to the beach to watch the sunrise."},
  {s:"旅行は{}の予定だ。",w:"三日間",r:"みっかかん",g:"か",x:["さんじつかん","さんびかん","みひかん"],en:"The trip is planned for three days."},
  {s:"四月{}から新しい仕事が始まる。",w:"一日",r:"ついたち",g:"sp",x:["いちか","いちび","ひとか"],also:{r:"いちじつ / ひとひ / いっぴ",why:"Dictionaries list these for the first of the month too, but they're rare. ついたち is what you'll almost always hear."},en:"My new job starts on April 1st."},
  {s:"五月{}に引っ越す。",w:"二十日",r:"はつか",g:"sp2",x:["にじゅっか","ふつか","ふたとおか"],also:{r:"にじゅうにち",why:"はつか is the standard reading for the 20th. にじゅうにち is also accepted in some situations, so it isn't wrong, but はつか is what you'll hear most."},en:"I'm moving on May 20th."},
  {s:"{}は雨が降っている。",w:"今日",r:"きょう",g:"sp3",x:["いまひ","こんび","きんにち"],note:"こんにち is also a reading of 今日, but it means nowadays, so it doesn't fit here.",en:"It's raining today."}],
 "人":[
  {s:"彼は{}です。",w:"日本人",r:"にほんじん",g:"じん",x:["にほんにん","にほんひと","にほんびと"],also:{r:"にっぽんじん",why:"にっぽんじん is also correct and sounds a little more emphatic or formal. にほんじん is the usual everyday reading."},en:"He's Japanese."},
  {s:"{}と食事をした。",w:"友人",r:"ゆうじん",g:"じん",x:["ゆうにん","ともひと","ゆうびと"],en:"I had a meal with a friend."},
  {s:"{}で旅行に行った。",w:"三人",r:"さんにん",g:"にん",x:["さんじん","みひと","さんびと"],en:"The three of us went on a trip."},
  {s:"古い{}を集めている。",w:"人形",r:"にんぎょう",g:"にん",x:["じんぎょう","ひとけい","じんけい"],en:"I collect old dolls."},
  {s:"あの{}は誰ですか。",w:"人",r:"ひと",g:"ひと",x:["じん","にん","びと"],en:"Who is that person?"},
  {s:"最近、{}ができた。",w:"恋人",r:"こいびと",g:"びと",x:["こいひと","れんじん","れんにん"],en:"I recently started seeing someone."},
  {s:"休日は{}で過ごすのが好きだ。",w:"一人",r:"ひとり",g:"sp",x:["いちじん","ひとじん","いちびと"],en:"I like spending my days off alone."},
  {s:"{}で写真を撮った。",w:"二人",r:"ふたり",g:"sp2",x:["ふたじん","にじん","ふたびと"],en:"The two of us took a photo."},
  {s:"{}になったら、一人暮らしをしたい。",w:"大人",r:"おとな",g:"sp3",x:["おおひと","おおにん","だいびと"],en:"When I grow up, I want to live on my own."}],
 "下":[
  {s:"{}で会社に行く。",w:"地下鉄",r:"ちかてつ",g:"か",x:["ちげてつ","ちしたてつ","ちしもてつ"],en:"I take the subway to work."},
  {s:"気温が零度{}になった。",w:"以下",r:"いか",g:"か",x:["いげ","いした","いしも"],en:"The temperature fell below zero."},
  {s:"次の駅で{}する。",w:"下車",r:"げしゃ",g:"げ",x:["かしゃ","したしゃ","くだしゃ"],en:"I'm getting off at the next station."},
  {s:"猫が机の{}で寝ている。",w:"下",r:"した",g:"した",x:["か","げ","もと"],note:"もと is also a reading of 下, but it is used in set phrases like 法の下 (under the law) or 指導の下 (under guidance). For something physically underneath, like under a desk, it's した.",en:"The cat is sleeping under the desk."},
  {s:"{}に向かって歩いた。",w:"川下",r:"かわしも",g:"しも",x:["かわした","かわか","かわげ"],en:"I walked downstream."},
  {s:"やっと熱が{}。",w:"下がった",r:"さがった",g:"さ",x:["くだがった","おがった","げがった"],en:"My fever finally went down."},
  {s:"音量を{}ください。",w:"下げて",r:"さげて",g:"さ",x:["おげて","くだげて","したげて"],en:"Please turn the volume down."},
  {s:"ゆっくり山道を{}。",w:"下った",r:"くだった",g:"くだ",x:["さった","おった","したった"],en:"We slowly made our way down the mountain path."},
  {s:"階段を{}ときは気をつけて。",w:"下りる",r:"おりる",g:"お",x:["くだりる","さりる","したりる"],en:"Be careful when you go down the stairs."},
  {s:"銀行でお金を{}。",w:"下ろした",r:"おろした",g:"お",x:["くだろした","さろした","したろした"],en:"I withdrew money at the bank."},
  {s:"私は歌が{}だ。",w:"下手",r:"へた",g:"sp",x:["げしゅ","かしゅ","したしゅ"],note:"したて and しもて are other words written 下手, but 'bad at' is always へた.",en:"I'm bad at singing."}],
 "上":[
  {s:"{}でお昼を食べた。",w:"屋上",r:"おくじょう",g:"じょう",x:["おくうえ","やじょう","おくかみ"],en:"I ate lunch on the roof."},
  {s:"二十歳{}の方のみ入れます。",w:"以上",r:"いじょう",g:"じょう",x:["いうえ","いかみ","いしょう"],en:"Only people aged 20 and over may enter."},
  {s:"本は棚の{}にある。",w:"上",r:"うえ",g:"うえ",x:["じょう","うわ","あげ"],en:"The book is on the shelf."},
  {s:"寒いので{}を着た。",w:"上着",r:"うわぎ",g:"うわ",x:["じょうぎ","かみぎ","あげぎ"],en:"It was cold, so I put on a jacket."},
  {s:"{}から船が来た。",w:"川上",r:"かわかみ",g:"かみ",x:["かわじょう","かわあげ","かわのぼ"],en:"A boat came down from upstream."},
  {s:"わかる人は手を{}ください。",w:"上げて",r:"あげて",g:"あ",x:["のぼげて","うえげて","じょうげて"],en:"Raise your hand if you know."},
  {s:"また物価が{}。",w:"上がった",r:"あがった",g:"あ",x:["のぼがった","うえがった","うわがった"],en:"Prices have gone up again."},
  {s:"坂を{}と駅がある。",w:"上る",r:"のぼる",g:"のぼ",x:["あがる","うえる","かみる"],en:"The station is at the top of the hill."},
  {s:"彼女は料理が{}だ。",w:"上手",r:"じょうず",g:"sp",x:["うえて","かみしゅ","じょうしゅ"],note:"うわて and かみて are other words written 上手, but 'good at' is always じょうず.",en:"She's a good cook."}],
 "明":[
  {s:"先生の{}はわかりやすい。",w:"説明",r:"せつめい",g:"めい",x:["せつみょう","せつあけ","せつあか"],en:"The teacher explains things clearly."},
  {s:"この駅は{}時代にできた。",w:"明治",r:"めいじ",g:"めい",x:["みょうじ","あけじ","あかじ"],en:"This station opened in the Meiji era."},
  {s:"{}、改めてお電話します。",w:"明晩",r:"みょうばん",g:"みょう",x:["めいばん","あすばん","あけばん"],en:"I'll call you again tomorrow evening."},
  {s:"この部屋は{}。",w:"明るい",r:"あかるい",g:"あか",x:["あきるい","めいるい","あけるい"],en:"This room is bright."},
  {s:"{}をつけてください。",w:"明かり",r:"あかり",g:"あか",x:["あけり","めいり","あきり"],en:"Please turn on the light."},
  {s:"結果は{}だ。",w:"明らか",r:"あきらか",g:"あき",x:["あからか","めいらか","あけらか"],en:"The result is obvious."},
  {s:"やっと夜が{}。",w:"明けた",r:"あけた",g:"あ",x:["あかけた","めいけた","あきけた"],en:"Day finally broke."},
  {s:"{}、雨はやんでいた。",w:"明くる日",r:"あくるひ",g:"あ",x:["めいくるひ","あきくるひ","みょうくるひ"],en:"The next day, the rain had stopped."},
  {s:"{}は休みです。",w:"明日",r:"あした",g:"sp",also:{r:"あす / みょうにち",why:"あした is everyday speech, あす is a little more formal and みょうにち is very formal. All three are correct."},x:["めいにち","あかひ","あけひ"],en:"I'm off tomorrow."}],
 "分":[
  {s:"まずは{}でやってみる。",w:"自分",r:"じぶん",g:"ぶん",x:["じふん","じわ","じぷん"],en:"First, I'll try doing it myself."},
  {s:"ケーキを{}食べた。",w:"半分",r:"はんぶん",g:"ぶん",x:["はんぷん","はんふん","はんわ"],en:"I ate half of the cake."},
  {s:"駅まで歩いて{}かかる。",w:"五分",r:"ごふん",g:"ふん",x:["ごぷん","ごわ","いつわ"],en:"It's a five-minute walk to the station."},
  {s:"カップ麺はお湯を入れて{}待つ。",w:"三分",r:"さんぷん",g:"ぷん",x:["さんふん","さんわ","みわ"],en:"For cup noodles, add hot water and wait three minutes."},
  {s:"この試合は{}だ。",w:"五分五分",r:"ごぶごぶ",g:"ぶ",x:["ごふんごふん","ごぶんごぶん","ごわごわ"],en:"This match could go either way."},
  {s:"{}本を一晩で読んだ。",w:"分厚い",r:"ぶあつい",g:"ぶ",x:["ぶんあつい","ふんあつい","わあつい"],en:"I read a thick book in one night."},
  {s:"やっと答えが{}。",w:"分かった",r:"わかった",g:"わ",x:["ぶかった","ふんかった","わけかった"],en:"I finally figured out the answer."},
  {s:"ピザを四つに{}。",w:"分けた",r:"わけた",g:"わ",x:["ぶけた","ぶんけた","わかけた"],en:"I cut the pizza into four."},
  {s:"この先で道が二つに{}いる。",w:"分かれて",r:"わかれて",g:"わ",x:["ぶかれて","ふんかれて","わけれて"],en:"The road splits in two up ahead."},
  {s:"時間はまだ{}ある。",w:"十分",r:"じゅうぶん",g:"sp",x:["じゅうふん","とおぶん","じゅうわ"],note:"Written the same, じゅっぷん means ten minutes. Here it means enough, so it's じゅうぶん.",en:"We still have plenty of time."}],
 "後":[
  {s:"{}三時に会おう。",w:"午後",r:"ごご",g:"ご",x:["ごこう","ごあと","ごのち"],en:"Let's meet at 3 p.m."},
  {s:"映画を{}まで見た。",w:"最後",r:"さいご",g:"ご",x:["さいこう","さいあと","さいうしろ"],en:"I watched the movie to the end."},
  {s:"{}に薬を飲む。",w:"食後",r:"しょくご",g:"ご",x:["しょくこう","しょくあと","しょくのち"],en:"I take my medicine after meals."},
  {s:"試合の{}に点が入った。",w:"後半",r:"こうはん",g:"こう",x:["ごはん","あとはん","うしろはん"],en:"A goal was scored in the second half."},
  {s:"彼は会社の{}だ。",w:"後輩",r:"こうはい",g:"こう",x:["ごはい","あとはい","のちはい"],en:"He's my junior at work."},
  {s:"{}電話するね。",w:"後で",r:"あとで",g:"あと",x:["ごで","こうで","うしで"],en:"I'll call you later."},
  {s:"{}を見て！",w:"後ろ",r:"うしろ",g:"うし",x:["あとろ","のちろ","ごろ"],en:"Look behind you!"},
  {s:"{}ご連絡します。",w:"後ほど",r:"のちほど",g:"のち",x:["あとほど","ごほど","うしほど"],en:"I'll get back to you later."}],
 "大":[
  {s:"兄は{}で歴史を学んでいる。",w:"大学",r:"だいがく",g:"だい",x:["たいがく","おおがく","おおまなび"],en:"My older brother studies history at university."},
  {s:"ラーメンが{}だ。",w:"大好き",r:"だいすき",g:"だい",x:["たいすき","おおすき","おとすき"],en:"I love ramen."},
  {s:"家族は{}だ。",w:"大切",r:"たいせつ",g:"たい",x:["だいせつ","おおせつ","おおきり"],en:"Family is important."},
  {s:"明日はサッカーの{}がある。",w:"大会",r:"たいかい",g:"たい",x:["だいかい","おおかい","おおあい"],en:"There's a soccer tournament tomorrow."},
  {s:"{}で電車が止まった。",w:"大雨",r:"おおあめ",g:"おお",x:["だいあめ","たいあめ","おおう"],also:{r:"たいう",why:"たいう is a formal reading you may see in writing. In everyday speech it's おおあめ."},en:"The trains stopped because of heavy rain."},
  {s:"みんな{}声で笑った。",w:"大きな",r:"おおきな",g:"おお",x:["だいきな","たいきな","おときな"],en:"Everyone laughed out loud."},
  {s:"ご飯を{}にした。",w:"大盛り",r:"おおもり",g:"おお",x:["だいもり","たいもり","だいせい"],en:"I ordered a large serving of rice."},
  {s:"早く{}になりたい。",w:"大人",r:"おとな",g:"sp",x:["おおひと","おおにん","だいびと"],en:"I want to grow up fast."}],
 "行":[
  {s:"来月、京都へ{}する。",w:"旅行",r:"りょこう",g:"こう",x:["りょぎょう","りょいく","たびこう"],en:"I'm traveling to Kyoto next month."},
  {s:"{}は三時に閉まる。",w:"銀行",r:"ぎんこう",g:"こう",x:["ぎんぎょう","ぎんいく","ぎんあん"],en:"The bank closes at three."},
  {s:"考える前に{}した。",w:"行動",r:"こうどう",g:"こう",x:["ぎょうどう","いくどう","おこなどう"],en:"I acted before I thought."},
  {s:"人気店の前に{}ができていた。",w:"行列",r:"ぎょうれつ",g:"ぎょう",x:["こうれつ","いくれつ","あんれつ"],en:"There was a line outside the popular shop."},
  {s:"学校の{}に参加した。",w:"行事",r:"ぎょうじ",g:"ぎょう",x:["こうじ","いくじ","あんじ"],en:"I took part in a school event."},
  {s:"明日、病院に{}。",w:"行く",r:"いく",g:"い",x:["おこなく","ぎょうく","あんく"],also:{r:"ゆく",why:"ゆく is also correct. It sounds a little more literary, so いく is what you'll usually hear."},en:"I'm going to the hospital tomorrow."},
  {s:"試験は毎年三月に{}。",w:"行う",r:"おこなう",g:"おこな",x:["いう","ゆう","こうなう"],en:"The exam is held every March."},
  {s:"{}の明かりが優しい。",w:"行灯",r:"あんどん",g:"あん",x:["こうとう","ぎょうとう","いくとう"],en:"The paper lantern gives off a soft light."},
  {s:"犯人の{}はまだわからない。",w:"行方",r:"ゆくえ",g:"sp",x:["こうほう","ぎょうほう","いくかた"],en:"The culprit's whereabouts are still unknown."}],
 "重":[
  {s:"{}が二キロ増えた。",w:"体重",r:"たいじゅう",g:"じゅう",x:["たいちょう","たいおも","たいかさ"],en:"I gained two kilos."},
  {s:"これはとても{}な話だ。",w:"重要",r:"じゅうよう",g:"じゅう",x:["ちょうよう","おもよう","かさよう"],en:"This is a very important matter."},
  {s:"{}な経験をした。",w:"貴重",r:"きちょう",g:"ちょう",x:["きじゅう","きおも","きかさ"],en:"It was a valuable experience."},
  {s:"雪の日は{}に運転する。",w:"慎重",r:"しんちょう",g:"ちょう",x:["しんじゅう","しんおも","しんえ"],en:"I drive carefully on snowy days."},
  {s:"この箱は{}。",w:"重い",r:"おもい",g:"おも",x:["かさい","じゅうい","えい"],en:"This box is heavy."},
  {s:"皿を{}片付けた。",w:"重ねて",r:"かさねて",g:"かさ",x:["おもねて","じゅうねて","えねて"],en:"I stacked the plates and put them away."},
  {s:"予定が{}。",w:"重なった",r:"かさなった",g:"かさ",x:["おもなった","じゅうなった","えなった"],en:"My plans clashed."},
  {s:"公園の{}が咲いた。",w:"八重桜",r:"やえざくら",g:"え",x:["はちじゅうざくら","やおもざくら","はちえざくら"],en:"The double-flowered cherry trees in the park are in bloom."},
  {s:"私は{}まぶただ。",w:"一重",r:"ひとえ",g:"え",x:["いちじゅう","ひとおも","いちえ"],en:"I have single eyelids."}],
 "強":[
  {s:"毎日、日本語を{}している。",w:"勉強",r:"べんきょう",g:"きょう",x:["べんごう","べんつよ","べんし"],en:"I study Japanese every day."},
  {s:"チームの守りを{}する。",w:"強化",r:"きょうか",g:"きょう",x:["ごうか","つよか","しいか"],en:"We're going to strengthen the team's defense."},
  {s:"彼のやり方は少し{}だ。",w:"強引",r:"ごういん",g:"ごう",x:["きょういん","つよびき","しいいん"],en:"His approach is a bit pushy."},
  {s:"コンビニに{}が入った。",w:"強盗",r:"ごうとう",g:"ごう",x:["きょうとう","つよとう","しいとう"],en:"A robber broke into the convenience store."},
  {s:"今日は風が{}。",w:"強い",r:"つよい",g:"つよ",x:["きょうい","ごうい","しいい"],en:"The wind is strong today."},
  {s:"雨が{}きた。",w:"強まって",r:"つよまって",g:"つよ",x:["きょうまって","ごうまって","しいまって"],en:"The rain is getting heavier."},
  {s:"また残業を{}。",w:"強いられた",r:"しいられた",g:"し",x:["つよいられた","きょういられた","ごういられた"],en:"I was forced to work overtime again."}],
 "女":[
  {s:"あの{}は映画で有名になった。",w:"女優",r:"じょゆう",g:"じょ",x:["にょゆう","おんなゆう","めゆう"],en:"That actress became famous through films."},
  {s:"この店は{}に人気がある。",w:"女性",r:"じょせい",g:"じょ",x:["にょせい","おんなせい","めせい"],en:"This shop is popular with women."},
  {s:"{}は今年、小学校に入る。",w:"長女",r:"ちょうじょ",g:"じょ",x:["ちょうにょ","ちょうおんな","ながめ"],en:"Our eldest daughter starts elementary school this year."},
  {s:"{}は窓の外を見ていた。",w:"少女",r:"しょうじょ",g:"じょ",x:["しょうにょ","しょうおんな","すくなめ"],en:"The girl was looking out of the window."},
  {s:"家のことは{}に任せておけば安心だ。",w:"女房",r:"にょうぼう",g:"にょう",x:["じょぼう","おんなぼう","めぼう"],note:"女房 is a casual, slightly old-fashioned word for one's own wife, mostly used by men.",en:"I can rest easy if I leave the house to my wife."},
  {s:"{}が空から舞い降りる昔話がある。",w:"天女",r:"てんにょ",g:"にょ",x:["てんじょ","てんおんな","てんめ"],en:"There is an old tale of a celestial maiden floating down from the sky."},
  {s:"公園で{}が遊んでいる。",w:"女の子",r:"おんなのこ",g:"おんな",x:["じょのこ","にょのこ","おんなのご"],en:"A girl is playing in the park."},
  {s:"{}は難しい、とよく言われる。",w:"女心",r:"おんなごころ",g:"おんな",x:["じょしん","にょしん","めごころ"],en:"People often say a woman's heart is hard to understand."},
  {s:"広場に{}の像が立っている。",w:"女神",r:"めがみ",g:"め",x:["にょがみ","おんながみ","おんなしん"],also:{r:"じょしん",why:"じょしん is a rarer reading, mostly seen in writing. めがみ is the usual reading."},en:"A statue of a goddess stands in the square."},
  {s:"{}の祈りが神社に響いた。",w:"乙女",r:"おとめ",g:"sp",x:["おつじょ","いつめ","おとじょ"],en:"A maiden's prayer rang through the shrine."}],
 "白":[
  {s:"試験の答案を{}のまま出してしまった。",w:"白紙",r:"はくし",g:"はく",x:["びゃくし","しろし","はくがみ"],en:"I handed in my test paper blank."},
  {s:"名前の欄が{}になっている。",w:"空白",r:"くうはく",g:"はく",x:["くうびゃく","そらしろ","あきはく"],en:"The name box has been left blank."},
  {s:"ついに犯人が{}した。",w:"白状",r:"はくじょう",g:"はく",x:["びゃくじょう","しろじょう","しらじょう"],en:"The culprit finally confessed."},
  {s:"鍋に{}を入れる。",w:"白菜",r:"はくさい",g:"はく",x:["びゃくさい","しろさい","しらさい"],en:"I put napa cabbage in the hot pot."},
  {s:"湖に{}が泳いでいる。",w:"白鳥",r:"はくちょう",g:"はく",x:["びゃくちょう","しらちょう","はくとり"],en:"Swans are swimming on the lake."},
  {s:"{}シャツを買った。",w:"白い",r:"しろい",g:"しろ",x:["しらい","はくい","つろい"],en:"I bought a white shirt."},
  {s:"{}の魚が好きだ。",w:"白身",r:"しろみ",g:"しろ",x:["はくみ","しらみ","びゃくみ"],en:"I like white-fleshed fish."},
  {s:"すき焼きに{}を入れた。",w:"白滝",r:"しらたき",g:"しら",x:["しろたき","はくたき","しろだき"],en:"I put shirataki noodles in the sukiyaki."},
  {s:"夜が明けて、空が{}できた。",w:"白んで",r:"しらんで",g:"しら",x:["しろんで","はくんで","しらいで"],en:"Day broke and the sky began to turn light."},
  {s:"最近、{}が増えてきた。",w:"白髪",r:"しらが",g:"sp",x:["しろかみ","しろが","はくが"],also:{r:"はくはつ",why:"はくはつ is also correct, but it is a formal or literary word. In everyday speech it's しらが."},en:"I've been getting more gray hair lately."}],
 "角":[
  {s:"ピザを{}に切った。",w:"三角",r:"さんかく",g:"かく",x:["さんかど","みつかく","さんつの"],en:"I cut the pizza into triangles."},
  {s:"写真を撮る{}を変えてみた。",w:"角度",r:"かくど",g:"かく",x:["かどど","つのど","かくたび"],en:"I tried changing the angle I take the photo from."},
  {s:"暗くなって{}がわからなくなった。",w:"方角",r:"ほうがく",g:"かく",x:["ほうかく","ほうかど","かたかく"],en:"It got dark and I lost my sense of direction."},
  {s:"{}箱にお菓子が入っている。",w:"四角い",r:"しかくい",g:"かく",x:["よんかくい","しかど","よつかどい"],en:"The sweets are in a square box."},
  {s:"{}にパン屋がある。",w:"街角",r:"まちかど",g:"かど",x:["まちかく","まちつの","まちすみ"],en:"There's a bakery on the street corner."},
  {s:"次の{}を右に曲がってください。",w:"曲がり角",r:"まがりかど",g:"かど",x:["まがりかく","まがりつの","きょくかく"],en:"Please turn right at the next corner."},
  {s:"机の{}にぶつかった。",w:"角",r:"かど",g:"かど",x:["かく","つの","すみ"],note:"On its own, 角 is read かど for a corner and つの for a horn. The word around it tells you which.",en:"I bumped into the corner of the desk."},
  {s:"{}は日当たりがいい。",w:"角部屋",r:"かどべや",g:"かど",x:["かくべや","つのべや","かどへや"],en:"The corner unit gets good sunlight."},
  {s:"鹿の{}は毎年生えかわる。",w:"角",r:"つの",g:"つの",x:["かく","かど","すみ"],note:"On its own, 角 is read かど for a corner and つの for a horn. The word around it tells you which.",en:"A deer's antlers grow back every year."},
  {s:"{}の音が山にこだました。",w:"角笛",r:"つのぶえ",g:"つの",x:["かくぶえ","かどぶえ","つのふえ"],en:"The sound of a horn echoed on the mountain."}],
 "合":[
  {s:"試験に{}した。",w:"合格",r:"ごうかく",g:"ごう",x:["がっかく","かっかく","あいかく"],en:"I passed the exam."},
  {s:"来週は{}が悪い。",w:"都合",r:"つごう",g:"ごう",x:["つがっ","つあい","とごう"],en:"Next week is not convenient for me."},
  {s:"クラスで{}の練習をした。",w:"合唱",r:"がっしょう",g:"がっ",x:["ごうしょう","かっしょう","あいしょう"],en:"Our class practiced a choral piece."},
  {s:"夏休みに{}に参加した。",w:"合宿",r:"がっしゅく",g:"がっ",x:["ごうしゅく","かっしゅく","あいしゅく"],en:"I joined a training camp over the summer break."},
  {s:"昔の{}を描いた映画を見た。",w:"合戦",r:"かっせん",g:"かっ",x:["ごうせん","がっせん","あいせん"],en:"I watched a film about a battle of long ago."},
  {s:"雨なので{}を着た。",w:"合羽",r:"かっぱ",g:"かっ",x:["がっぱ","ごうは","あいば"],note:"カッ is a rare on'yomi of 合. You see it in 合羽 and 合戦.",en:"It was raining, so I put on a raincoat."},
  {s:"朝のバスに{}ように家を出た。",w:"間に合う",r:"まにあう",g:"あ",x:["まにごう","まにかっ","まにあわす"],en:"I left home so as to be in time for the morning bus."},
  {s:"私は彼と意見が{}。",w:"合う",r:"あう",g:"あ",x:["ごう","がっ","あわう"],en:"He and I see eye to eye."},
  {s:"駅で友達と{}をした。",w:"待ち合わせ",r:"まちあわせ",g:"あわ",x:["まちあわし","まちごうせ","まちがっせ"],en:"I arranged to meet my friend at the station."},
  {s:"みんなで力を{}頑張った。",w:"合わせて",r:"あわせて",g:"あわ",x:["ごうせて","がっせて","あいせて"],en:"We all joined forces and did our best."},
 ],
 "食":[
  {s:"夜は家族で{}をする。",w:"食事",r:"しょくじ",g:"しょく",x:["しょくごと","じきじ","たべこと"],en:"In the evening we have a meal with the family."},
  {s:"学校の{}は昼休みに混む。",w:"食堂",r:"しょくどう",g:"しょく",x:["じきどう","しょくとう","たべどう"],en:"The school cafeteria gets crowded at lunch break."},
  {s:"風邪で{}がない。",w:"食欲",r:"しょくよく",g:"しょく",x:["じきよく","しょくおく","たべよく"],en:"I have no appetite because of a cold."},
  {s:"週に一度は{}をする。",w:"外食",r:"がいしょく",g:"しょく",x:["がいじき","そとしょく","がいくう"],en:"I eat out once a week."},
  {s:"健康のために一日{}をした。",w:"断食",r:"だんじき",g:"じき",x:["だんくい","だんたべ","たんじき"],note:"ジキ is the rarer on'yomi of 食. Learn it as part of the word 断食.",en:"For my health, I fasted for a day."},
  {s:"朝ご飯にパンを{}。",w:"食べる",r:"たべる",g:"た",x:["くべる","じきる","しょくる"],en:"I eat bread for breakfast."},
  {s:"あいつは本当によく{}なあ。",w:"食う",r:"くう",g:"く",x:["たう","しょくう","たべう"],note:"食う is a blunt, casual word for 食べる. You hear it mostly in informal speech.",en:"He sure eats a lot, doesn't he?"},
  {s:"ボクサーは強烈なパンチを{}。",w:"食らった",r:"くらった",g:"くら",x:["たべらった","しょくらった","じきらった"],note:"食らう means to eat, but it is also used for receiving something unpleasant, such as a punch or a scolding.",en:"The boxer took a heavy punch."},
  {s:"二人の話が{}いる。",w:"食い違って",r:"くいちがって",g:"く",x:["たべちがって","しょくいちがって","じきちがって"],en:"The two accounts do not match."},
 ],
};
/* Hard mode: longer, natural sentences that use the same kanji several times. Several per kanji, picked at random. */
const HARD=[
 {k:"生",en:"My teacher was born in Tokyo and has apparently loved draft beer since university.",
  parts:[{w:"先生",r:"せんせい",x:["せんしょう","せんなま","せんいき"]},"は東京",{w:"生まれ",r:"うまれ",x:["いまれ","はまれ","なまれ"]},"で、",{w:"大学生",r:"だいがくせい",x:["だいがくしょう","だいがくなま","だいがくいき"]},"のころから",{w:"生ビール",r:"なまビール",x:["せいビール","いきビール","きビール"]},"が大好きだったそうだ。"]},
 {k:"生",en:"You only turn twenty once, so for my birthday I booked a restaurant with live music for the first time in my life.",
  parts:["二十歳の",{w:"誕生日",r:"たんじょうび",x:["たんせいび","たんしょうび","たんなまび"]},"は",{w:"一生",r:"いっしょう",x:["いちなま","いちせい","いちいき"]},"に一度なので、",{w:"生まれて",r:"うまれて",x:["いまれて","はまれて","なまれて"]},"初めて",{w:"生演奏",r:"なまえんそう",x:["せいえんそう","しょうえんそう","いきえんそう"]},"のあるレストランを予約した。"]},
 {k:"生",en:"Weeds had come up in the lawn, so I pulled them out, careful not to step on any small creatures.",
  parts:["庭の",{w:"芝生",r:"しばふ",x:["しばせい","しばなま","しばき"]},"に雑草が",{w:"生えて",r:"はえて",x:["うえて","いえて","なまえて"]},"きたので、",{w:"生き物",r:"いきもの",x:["うきもの","はきもの","なまきもの"]},"を踏まないように気をつけながら抜いた。"]},

 {k:"日",en:"I'm busy every day, so Sunday is the one day I take a slow walk and watch the sunrise.",
  parts:[{w:"毎日",r:"まいにち",x:["まいひ","まいじつ","まいか"]},"忙しいので、",{w:"日曜日",r:"にちようび",x:["ひようび","にちようにち","じつようひ"]},"だけは",{w:"朝日",r:"あさひ",x:["あさにち","あさか","あさじつ"]},"を見ながらゆっくり散歩する。"]},
 {k:"日",en:"I joined the company on April 1st, and today is my third day. I'm worn out from the weekdays, so I can't wait for my day off.",
  parts:["四月",{w:"一日",r:"ついたち",x:["いちか","いちび","ひとか"],also:{r:"いちじつ / ひとひ / いっぴ",why:"Dictionaries list these for the first of the month too, but they're rare. ついたち is what you'll almost always hear."}},"に入社して、",{w:"今日",r:"きょう",x:["いまひ","こんび","きんにち"],note:"こんにち is also a reading of 今日, but it means nowadays, so it doesn't fit here."},"で",{w:"三日目",r:"みっかめ",x:["さんじつめ","みひめ","さんびめ"]},"。",{w:"平日",r:"へいじつ",x:["へいにち","へいひ","へいび"]},"の疲れが取れないので、",{w:"休日",r:"きゅうじつ",x:["きゅうにち","やすみび","きゅうひ"]},"が待ち遠しい。"]},
 {k:"日",en:"Today, May 20th, the sun is expected to be strong. Don't forget your sunscreen.",
  parts:[{w:"本日",r:"ほんじつ",x:["ほんにち","ほんひ","ほんび"]},"五月",{w:"二十日",r:"はつか",x:["にじゅっか","ふつか","ふたとおか"],also:{r:"にじゅうにち",why:"はつか is the standard reading for the 20th. にじゅうにち is also accepted in some situations, so it isn't wrong, but はつか is what you'll hear most."}},"は",{w:"日差し",r:"ひざし",x:["にちざし","じつざし","かざし"]},"が強くなる予報です。",{w:"日焼け止め",r:"ひやけどめ",x:["にちやけどめ","じつやけどめ","かやけどめ"]},"を忘れずに。"]},

 {k:"人",en:"I didn't want to go alone, so I went to Kyoto with three Japanese friends.",
  parts:[{w:"一人",r:"ひとり",x:["いちじん","ひとじん","いちびと"]},"では心細かったので、",{w:"日本人",r:"にほんじん",x:["にほんにん","にほんひと","にほんびと"],also:{r:"にっぽんじん",why:"にっぽんじん is also correct and sounds a little more emphatic or formal. にほんじん is the usual everyday reading."}},"の",{w:"友人",r:"ゆうじん",x:["ゆうにん","ともひと","ゆうびと"]},{w:"三人",r:"さんにん",x:["さんじん","みひと","さんびと"]},"と京都へ旅行に行った。"]},
 {k:"人",en:"Plenty of people still treasure a doll they were given as a child, even as adults.",
  parts:[{w:"大人",r:"おとな",x:["おおひと","おおにん","だいびと"]},"になった今も、子どものころにもらった",{w:"人形",r:"にんぎょう",x:["じんぎょう","ひとけい","じんけい"]},"を大切にしている",{w:"人",r:"ひと",x:["じん","にん","びと"]},"は多い。"]},
 {k:"人",en:"The two of them are a couple, but they hardly talk to each other in front of other people.",
  parts:[{w:"二人",r:"ふたり",x:["ふたじん","にじん","ふたびと"]},"は",{w:"恋人",r:"こいびと",x:["こいひと","れんじん","れんにん"]},"同士だが、",{w:"人前",r:"ひとまえ",x:["じんまえ","にんぜん","ひとぜん"],note:"With a number in front, it becomes にんまえ (a portion), as in 二人前."},"ではあまり話さない。"]},

 {k:"下",en:"I got off the subway, went down the stairs, and found a path leading downstream right in front of me.",
  parts:[{w:"地下鉄",r:"ちかてつ",x:["ちげてつ","ちしたてつ","ちしもてつ"]},"を降りて階段を",{w:"下りる",r:"おりる",x:["くだりる","さりる","したりる"]},"と、目の前に",{w:"川下",r:"かわしも",x:["かわした","かわか","かわげ"]},"へ続く道があった。"]},
 {k:"下",en:"My fever wouldn't go down, so I went to the clinic downstairs, where they told me to drink plenty of fluids.",
  parts:["熱がなかなか",{w:"下がらない",r:"さがらない",x:["くだがらない","おがらない","げがらない"]},"ので",{w:"下",r:"した",x:["か","げ","もと"],note:"もと is also a reading of 下, but it is used in set phrases like 法の下 (under the law). For a floor below, it's した."},"の階の病院に行くと、「水分をたくさんとって",{w:"下さい",r:"ください",x:["おさい","したさい","げさい"]},"」と言われた。"]},
 {k:"下",en:"I'm bad at singing and always score 60 or below, so I turn the volume down at karaoke.",
  parts:["歌が",{w:"下手",r:"へた",x:["げしゅ","かしゅ","したしゅ"],note:"したて and しもて are other words written 下手, but 'bad at' is always へた."},"で点数はいつも六十点",{w:"以下",r:"いか",x:["いげ","いした","いしも"]},"なので、カラオケでは音量を",{w:"下げて",r:"さげて",x:["おげて","くだげて","したげて"]},"歌う。"]},

 {k:"上",en:"From the roof of the building at the top of the hill, you get a good view upstream.",
  parts:["坂を",{w:"上った",r:"のぼった",x:["あがった","うえった","かみった"]},"先にあるビルの",{w:"屋上",r:"おくじょう",x:["おくうえ","やじょう","おくかみ"]},"から、",{w:"川上",r:"かわかみ",x:["かわじょう","かわあげ","かわのぼ"]},"の景色がよく見える。"]},
 {k:"上",en:"My mother is good at knitting and makes me a cardigan every year. This year's was waiting on my desk.",
  parts:["母は編み物が",{w:"上手",r:"じょうず",x:["うえて","かみしゅ","じょうしゅ"],note:"うわて and かみて are other words written 上手, but 'good at' is always じょうず."},"で、毎年",{w:"上着",r:"うわぎ",x:["じょうぎ","かみぎ","あげぎ"]},"を編んでくれる。今年の分は机の",{w:"上",r:"うえ",x:["じょう","うわ","あげ"]},"に置いてあった。"]},
 {k:"上",en:"Prices keep going up, but my salary never does. I can't cut back any more than this.",
  parts:["物価は",{w:"上がり",r:"あがり",x:["のぼがり","うえがり","じょうがり"]},"続けているのに、給料は一向に",{w:"上がらない",r:"あがらない",x:["のぼがらない","うえがらない","じょうがらない"]},"。これ",{w:"以上",r:"いじょう",x:["いうえ","いかみ","いしょう"]},"の節約は無理だ。"]},

 {k:"明",en:"Day broke, and even with the lights off, the room was bright enough.",
  parts:["夜が",{w:"明けて",r:"あけて",x:["あかけて","めいけて","あきけて"]},"、",{w:"明かり",r:"あかり",x:["あけり","めいり","あきり"]},"を消しても部屋は十分",{w:"明るかった",r:"あかるかった",x:["あきるかった","めいるかった","あけるかった"]},"。"]},
 {k:"明",en:"The teacher will explain the new plan at tomorrow's meeting. The reason should become clear then.",
  parts:[{w:"明日",r:"あした",x:["めいにち","あかひ","あけひ"],also:{r:"あす / みょうにち",why:"あした is everyday speech, あす is a little more formal and みょうにち is very formal. All three are correct."}},"の会議で、先生が新しい計画について",{w:"説明",r:"せつめい",x:["せつみょう","せつあけ","せつあか"]},"する予定だ。理由はそこで",{w:"明らか",r:"あきらか",x:["あからか","めいらか","あけらか"]},"になるだろう。"]},
 {k:"明",en:"I went to Meiji Shrine early the next morning, before the sky had grown light.",
  parts:[{w:"明治",r:"めいじ",x:["みょうじ","あけじ","あかじ"]},"神宮には、",{w:"明くる日",r:"あくるひ",x:["めいくるひ","あきくるひ","みょうくるひ"]},"の朝早く、まだ空が",{w:"明るく",r:"あかるく",x:["あきるく","めいるく","あけるく"]},"なる前に行った。"]},

 {k:"分",en:"I cut the cake in half and put my share in the fridge.",
  parts:["ケーキを",{w:"半分",r:"はんぶん",x:["はんぷん","はんふん","はんわ"]},"に",{w:"分けて",r:"わけて",x:["ぶけて","ぶんけて","わかけて"]},"、",{w:"自分",r:"じぶん",x:["じふん","じわ","じぷん"]},"の",{w:"分",r:"ぶん",x:["ふん","わ","ぷん"]},"は冷蔵庫に入れた。"]},
 {k:"分",en:"The cup noodles said to wait three minutes, but I had plenty of time, so I waited five.",
  parts:["カップ麺は",{w:"三分",r:"さんぷん",x:["さんふん","さんわ","みわ"]},"待つと書いてあったが、時間は",{w:"十分",r:"じゅうぶん",x:["じゅうふん","とおぶん","じゅうわ"],note:"Written the same, じゅっぷん means ten minutes. Here it means enough, so it's じゅうぶん."},"あるので",{w:"五分",r:"ごふん",x:["ごぷん","ごわ","いつわ"]},"待ってみた。"]},
 {k:"分",en:"Even after reading the thick manual, I had no idea how to use it. In the end I decided to try it myself.",
  parts:[{w:"分厚い",r:"ぶあつい",x:["ぶんあつい","ふんあつい","わあつい"]},"説明書を読んでも、使い方がまったく",{w:"分からなかった",r:"わからなかった",x:["ぶからなかった","ふんからなかった","わけらなかった"]},"。結局、",{w:"自分",r:"じぶん",x:["じふん","じわ","じぷん"]},"で試すことにした。"]},

 {k:"後",en:"After afternoon classes, I walked home with a younger student.",
  parts:[{w:"午後",r:"ごご",x:["ごこう","ごあと","ごのち"]},"の授業の",{w:"後で",r:"あとで",x:["ごで","こうで","うしで"]},"、",{w:"後輩",r:"こうはい",x:["ごはい","あとはい","のちはい"]},"と一緒に帰った。"]},
 {k:"後",en:"In the final minute of the second half, a player came from behind and stole the ball from me.",
  parts:["試合の",{w:"後半",r:"こうはん",x:["ごはん","あとはん","うしろはん"]},"、",{w:"最後",r:"さいご",x:["さいこう","さいあと","さいうしろ"]},"の一分で",{w:"後ろ",r:"うしろ",x:["あとろ","のちろ","ごろ"]},"から来た選手にボールを奪われた。"]},
 {k:"後",en:"Please take this medicine after meals. We'll let you know your test results later.",
  parts:["この薬は",{w:"食後",r:"しょくご",x:["しょくこう","しょくあと","しょくのち"]},"に飲んでください。検査の結果は",{w:"後ほど",r:"のちほど",x:["あとほど","ごほど","うしほど"]},"お伝えします。"]},

 {k:"大",en:"Winning the tournament at university is still a precious memory for me.",
  parts:[{w:"大学",r:"だいがく",x:["たいがく","おおがく","おおまなび"]},"の",{w:"大会",r:"たいかい",x:["だいかい","おおかい","おおあい"]},"で優勝したことは、今でも",{w:"大切",r:"たいせつ",x:["だいせつ","おおせつ","おおきり"]},"な思い出だ。"]},
 {k:"大",en:"Even now that I'm an adult, I'm scared of the loud thunder on days of heavy rain.",
  parts:[{w:"大人",r:"おとな",x:["おおひと","おおにん","だいびと"]},"になった今でも、",{w:"大雨",r:"おおあめ",x:["だいあめ","たいあめ","おおう"],also:{r:"たいう",why:"たいう is a formal reading you may see in writing. In everyday speech it's おおあめ."}},"の日に鳴る雷の",{w:"大きな",r:"おおきな",x:["だいきな","たいきな","おときな"]},"音が怖い。"]},
 {k:"大",en:"I love ramen, and I always end up ordering a large serving.",
  parts:["ラーメンが",{w:"大好き",r:"だいすき",x:["たいすき","おおすき","おとすき"]},"で、いつも",{w:"大盛り",r:"おおもり",x:["だいもり","たいもり","だいせい"]},"を頼んでしまう。"]},

 {k:"行",en:"Before my trip, I withdrew money at the bank and went to the airport. There was a long line at the check-in counter.",
  parts:[{w:"旅行",r:"りょこう",x:["りょぎょう","りょいく","たびこう"]},"の前に",{w:"銀行",r:"ぎんこう",x:["ぎんぎょう","ぎんいく","ぎんあん"]},"でお金を下ろしてから空港へ",{w:"行った",r:"いった",x:["こうった","ぎょうった","ゆった"],note:"Written the same, おこなった means carried out. Here it means went, so it's いった."},"。カウンターには長い",{w:"行列",r:"ぎょうれつ",x:["こうれつ","いくれつ","あんれつ"]},"ができていた。"]},
 {k:"行",en:"The school's big event is held every October. The whole family is looking forward to going to watch.",
  parts:["学校の",{w:"行事",r:"ぎょうじ",x:["こうじ","いくじ","あんじ"]},"は毎年十月に",{w:"行われる",r:"おこなわれる",x:["いわれる","ゆわれる","こうわれる"]},"。家族みんなで見に",{w:"行く",r:"いく",x:["おこなく","ぎょうく","あんく"],also:{r:"ゆく",why:"ゆく is also correct. It sounds a little more literary, so いく is what you'll usually hear."}},"のが楽しみだ。"]},
 {k:"行",en:"The culprit's whereabouts are still unknown, but the police took action right away.",
  parts:["犯人の",{w:"行方",r:"ゆくえ",x:["こうほう","ぎょうほう","いくかた"]},"はまだ分からないが、警察はすぐに",{w:"行動",r:"こうどう",x:["ぎょうどう","いくどう","おこなどう"]},"を起こした。"]},

 {k:"重",en:"This box is heavy, so please carry it carefully. There are important documents inside.",
  parts:["この箱は",{w:"重い",r:"おもい",x:["かさい","じゅうい","えい"]},"ので、",{w:"慎重",r:"しんちょう",x:["しんじゅう","しんおも","しんえ"]},"に運んでください。中には",{w:"重要",r:"じゅうよう",x:["ちょうよう","おもよう","かさよう"]},"な書類が入っています。"]},
 {k:"重",en:"Work and moving house came at the same time, and I lost three kilos. My precious days off disappeared too.",
  parts:["仕事と引っ越しが",{w:"重なって",r:"かさなって",x:["おもなって","じゅうなって","えなって"]},"、",{w:"体重",r:"たいじゅう",x:["たいちょう","たいおも","たいかさ"]},"が三キロも減った。",{w:"貴重",r:"きちょう",x:["きじゅう","きおも","きかさ"]},"な休みも全部なくなった。"]},
 {k:"重",en:"In spring, the double-flowered cherry trees in the park bloom with their petals layered on top of one another.",
  parts:["春になると、公園の",{w:"八重桜",r:"やえざくら",x:["はちじゅうざくら","やおもざくら","はちえざくら"]},"が花びらを",{w:"重ねる",r:"かさねる",x:["じゅうねる","えねる","ちょうねる"]},"ように咲く。"]},

 {k:"強",en:"The wind is strong, so I decided to study at home today.",
  parts:["風が",{w:"強い",r:"つよい",x:["きょうい","ごうい","しいい"]},"ので、今日は家で",{w:"勉強",r:"べんきょう",x:["べんごう","べんつよ","べんし"]},"することにした。"]},
 {k:"強",en:"A company that pushes people into overtime with heavy-handed methods will eventually lose its staff.",
  parts:[{w:"強引",r:"ごういん",x:["きょういん","つよびき","しいいん"]},"なやり方で残業を",{w:"強いる",r:"しいる",x:["つよいる","きょういる","ごういる"]},"会社からは、いずれ人が辞めていく。"]},
 {k:"強",en:"There was a robbery in the neighborhood recently, so the police have stepped up their patrols.",
  parts:["最近、近所で",{w:"強盗",r:"ごうとう",x:["きょうとう","つよとう","しいとう"]},"事件があったので、警察がパトロールを",{w:"強化",r:"きょうか",x:["ごうか","つよか","しいか"]},"している。"]},
 {k:"女",en:"That actress was born the eldest daughter and, from a young age, liked reading better than the games girls were supposed to like.",
  parts:["あの",{w:"女優",r:"じょゆう",x:["にょゆう","おんなゆう","めゆう"]},"は",{w:"長女",r:"ちょうじょ",x:["ちょうにょ","ちょうおんな","ながめ"]},"として生まれ、幼いころから",{w:"女の子",r:"おんなのこ",x:["じょのこ","にょのこ","おんなのご"]},"らしい遊びより読書が好きだった。"]},
 {k:"女",en:"In front of a statue of a goddess from mythology, a girl quietly pressed her hands together.",
  parts:["神話に出てくる",{w:"女神",r:"めがみ",x:["にょがみ","おんながみ","おんなしん"],also:{r:"じょしん",why:"じょしん is a rarer reading, mostly seen in writing. めがみ is the usual reading."}},"の像の前で、一人の",{w:"少女",r:"しょうじょ",x:["しょうにょ","しょうおんな","すくなめ"]},"が静かに手を合わせていた。"]},
 {k:"女",en:"In the feather-robe legend, a celestial maiden who comes down to earth becomes a fisherman's wife, but in the end she returns to heaven.",
  parts:["羽衣伝説では、地上に降りた",{w:"天女",r:"てんにょ",x:["てんじょ","てんおんな","てんめ"]},"が漁師の",{w:"女房",r:"にょうぼう",x:["じょぼう","おんなぼう","めぼう"],note:"女房 is a casual, slightly old-fashioned word for one's own wife, mostly used by men."},"になるが、最後は天に帰ってしまう。"]},
 {k:"白",en:"Tonight I put white fish, napa cabbage and shirataki noodles in the hot pot.",
  parts:["今夜は",{w:"白身",r:"しろみ",x:["はくみ","しらみ","びゃくみ"]},"の魚と",{w:"白菜",r:"はくさい",x:["びゃくさい","しろさい","しらさい"]},"と",{w:"白滝",r:"しらたき",x:["しろたき","はくたき","しろだき"]},"を鍋に入れた。"]},
 {k:"白",en:"While I was watching the swans by the lake, the eastern sky began to turn light.",
  parts:["湖のほとりで",{w:"白鳥",r:"はくちょう",x:["びゃくちょう","しらちょう","はくとり"]},"を眺めているうちに、東の空が",{w:"白んで",r:"しらんで",x:["しろんで","はくんで","しらいで"]},"きた。"]},
 {k:"白",en:"My father has been getting more gray hair lately, and white shirts suit him well now.",
  parts:["最近、父は",{w:"白髪",r:"しらが",x:["しろかみ","しろが","はくが"],also:{r:"はくはつ",why:"はくはつ is also correct, but it is a formal or literary word. In everyday speech it's しらが."}},"が増えて、",{w:"白い",r:"しろい",x:["しらい","はくい","つろい"]},"シャツがよく似合うようになった。"]},
 {k:"角",en:"I moved into the corner unit of a square building on a street corner by the station.",
  parts:["駅前の",{w:"街角",r:"まちかど",x:["まちかく","まちつの","まちすみ"]},"にある",{w:"四角い",r:"しかくい",x:["よんかくい","しかど","よつかどい"]},"建物の",{w:"角部屋",r:"かどべや",x:["かくべや","つのべや","かどへや"]},"に引っ越した。"]},
 {k:"角",en:"To change the angle of the photo, I put the camera on a triangular stand.",
  parts:["写真を撮る",{w:"角度",r:"かくど",x:["かどど","つのど","かくたび"]},"を変えるため、",{w:"三角",r:"さんかく",x:["さんかど","みつかく","さんつの"]},"の形をした台にカメラを載せた。"]},
 {k:"角",en:"Past the next corner, a rock shaped like a cow's horn came into view.",
  parts:["次の",{w:"曲がり角",r:"まがりかど",x:["まがりかく","まがりつの","きょくかく"]},"を過ぎると、牛の",{w:"角",r:"つの",x:["かく","かど","すみ"],note:"On its own, 角 is read かど for a corner and つの for a horn. The word around it tells you which."},"のような形をした岩が見えてきた。"]},
 {k:"合",en:"The two schools merged, so we changed the choir's practice time to suit everyone.",
  parts:["二つの学校が",{w:"合併",r:"がっぺい",x:["ごうへい", "かっぺい", "あいへい"]},"したので、",{w:"合唱",r:"がっしょう",x:["ごうしょう", "かっしょう", "あいしょう"]},"の練習は全員の",{w:"都合",r:"つごう",x:["つがっ", "つあい", "とごう"]},"に",{w:"合わせて",r:"あわせて",x:["ごうせて", "がっせて", "かっせて"]},"時間を変えた。"]},
 {k:"合",en:"On the first day of camp, I joined up with the friends I had arranged to meet at the station, and we headed for the lodge.",
  parts:[{w:"合宿",r:"がっしゅく",x:["ごうしゅく", "かっしゅく", "あいしゅく"]},"の初日、駅で",{w:"待ち合わせた",r:"まちあわせた",x:["まちあいた", "まちごうせた", "まちがっせた"]},"仲間と",{w:"合流",r:"ごうりゅう",x:["がっりゅう", "かっりゅう", "あいりゅう"]},"し、宿に向かった。"]},
 {k:"合",en:"I walked around an old battlefield in the rain in a raincoat, and bought a charm to pray for passing my exam.",
  parts:["雨の中、",{w:"合羽",r:"かっぱ",x:["がっぱ", "ごうは", "あいば"],note:"カッ is a rare on'yomi of 合. You see it in 合羽 and 合戦."},"を着て古い",{w:"合戦",r:"かっせん",x:["ごうせん", "がっせん", "あいせん"]},"の跡を歩き、",{w:"合格",r:"ごうかく",x:["がっかく", "かっかく", "あいかく"]},"祈願のお守りを買った。"]},
 {k:"食",en:"I had no appetite because of a cold, and I couldn't manage much breakfast either.",
  parts:["風邪で",{w:"食欲",r:"しょくよく",x:["じきよく", "しょくおく", "たべよく"]},"がなく、",{w:"朝食",r:"ちょうしょく",x:["ちょうじき", "あさしょく", "ちょうたべ"]},"もあまり",{w:"食べられなかった",r:"たべられなかった",x:["くべられなかった", "しょくべられなかった", "じきべられなかった"]},"。"]},
 {k:"食",en:"I tried to rethink my life of eating out all the time by choosing my groceries more carefully, but a friend laughed and said it would be the same if I kept eating that much.",
  parts:[{w:"外食",r:"がいしょく",x:["がいじき", "そとしょく", "がいくう"]},"ばかりの生活を見直そうと",{w:"食品",r:"しょくひん",x:["じきひん", "しょくびん", "たべひん"]},"を選び直したが、友人は「あんなに",{w:"食う",r:"くう",x:["たう", "しょくう", "たべう"],note:"食う is a blunt, casual word for 食べる. You hear it mostly in informal speech."},"なら同じだ」と笑った。"]},
 {k:"食",en:"The two accounts did not match, so I meant to ask about it at the meal, but I was afraid of drawing criticism and just ate in silence.",
  parts:["二人の話が",{w:"食い違って",r:"くいちがって",x:["たべちがって", "しょくちがって", "じきいちがって"]},"いたため、",{w:"食事",r:"しょくじ",x:["しょくごと", "じきじ", "たべごと"]},"の席で確かめようとしたが、批判を",{w:"食らう",r:"くらう",x:["たべらう", "しょくらう", "じきらう"],note:"食らう means to eat, but it is also used for receiving something unpleasant, such as criticism or a punch."},"のが怖くて、",{w:"食べ",r:"たべ",x:["くべ", "しょくべ", "じきべ"]},"ながら黙っていた。"]},
];

/* Very hard: one passage that uses every Jōyō reading of the kanji once.
   Readings that share a sound but take different endings, like い(きる) and い(かす), count separately, as in the Jōyō table. */
const VHARD=[
 {k:"生",en:"The bearded teacher was born in Kyoto and is a very earnest man. When I asked about his upbringing, he said he has studied flower arranging since he was small and has spent his whole life devoted to flowers. 'Even the plants growing in a garden are alive. My job is to make the most of that life and create new beauty,' he said, and then drank his draft beer with obvious pleasure.",
  parts:["ひげを",{w:"生やした",r:"はやした",x:["いやした","うやした","なやした"]},{w:"先生",r:"せんせい",x:["せんしょう","せんなま","せんいき"]},"は京都の",{w:"生まれ",r:"うまれ",x:["いまれ","はまれ","なまれ"]},"で、",{w:"生真面目",r:"きまじめ",x:["なままじめ","せいまじめ","いきまじめ"]},"な人だ。",{w:"生い立ち",r:"おいたち",x:["いいたち","せいたち","はいたち"]},"を聞くと、幼いころから",{w:"生け花",r:"いけばな",x:["うけばな","はけばな","なまけばな"]},"を習い、",{w:"一生",r:"いっしょう",x:["いちなま","いちせい","いちいき"]},"を花に捧げて",{w:"生きて",r:"いきて",x:["うきて","はきて","なまきて"]},"きたという。「庭に",{w:"生える",r:"はえる",x:["うえる","いえる","なまえる"]},"草花にも命がある。その命を",{w:"生かして",r:"いかして",x:["うかして","はかして","なまかして"]},"新しい美を",{w:"生む",r:"うむ",x:["いむ","はむ","なむ"]},"のが仕事だ」と話したあと、彼はおいしそうに",{w:"生ビール",r:"なまビール",x:["せいビール","いきビール","きビール"]},"を飲んだ。"]},
 {k:"下",en:"My fever wouldn't go down, so I headed to the hospital. I got off the train, went through the underground passage and down the stairs. After walking down the hill to the hospital downstream, I put my bag down at reception and bowed. The doctor, who had worked for years under the director's guidance, quickly decided I needed to be admitted. 'Please put your bag under the bed,' the nurse said.",
  parts:["熱が",{w:"下がらない",r:"さがらない",x:["くだがらない","おがらない","げがらない"]},"ので病院へ向かった。駅で",{w:"下車",r:"げしゃ",x:["かしゃ","したしゃ","くだしゃ"]},"し、",{w:"地下",r:"ちか",x:["ちげ","ちした","ちしも"]},"の通路を抜けて階段を",{w:"下りた",r:"おりた",x:["くだりた","さりた","したりた"]},"。坂を",{w:"下って",r:"くだって",x:["したって","おって","げって"]},{w:"川下",r:"かわしも",x:["かわした","かわか","かわげ"]},"の病院に着くと、受付で荷物を",{w:"下ろして",r:"おろして",x:["くだろして","さろして","したろして"]},"頭を",{w:"下げた",r:"さげた",x:["おげた","くだげた","したげた"]},"。院長の指導の",{w:"下",r:"もと",x:["か","げ","しも"],note:"In phrases like 指導の下 (under someone's guidance), 下 is read もと. した is for things physically underneath."},"で長年働く医師は、すぐに入院が必要だと判断を",{w:"下した",r:"くだした",x:["おろした","さした","したした"]},"。「荷物はベッドの",{w:"下",r:"した",x:["もと","か","げ"],note:"もと is also a reading of 下, but it is used in set phrases like 指導の下 (under guidance). For something physically underneath, like under a bed, it's した."},"に置いて",{w:"下さい",r:"ください",x:["おさい","したさい","げさい"]},"」と看護師が言った。"]},
 {k:"明",en:"I couldn't sleep that night and waited for morning without turning on a light. The eastern sky began to glow, the room slowly grew lighter, and day broke. The phone calls were getting me nowhere, so once it was fully light I went to the police and explained what had happened. The next day a detective told me what had really happened. It was clear I had nothing to do with it, and at last I saw a ray of hope.",
  parts:["その夜は眠れず、",{w:"明かり",r:"あかり",x:["あけり","めいり","あきり"]},"もつけずに朝を待った。東の空が",{w:"明らみ",r:"あからみ",x:["あきらみ","めいらみ","あけらみ"],note:"明らむ (あからむ) and 明るむ (あかるむ) both mean to grow light. They are mostly used in writing."},"、部屋がしだいに",{w:"明るんで",r:"あかるんで",x:["あきるんで","めいるんで","あけるんで"]},"、夜が",{w:"明けた",r:"あけた",x:["あかけた","めいけた","あきけた"]},"。電話では埒が",{w:"明かない",r:"あかない",x:["めいかない","あけかない","あきない"],note:"埒が明かない (らちがあかない) is a set phrase meaning to get nowhere. It is where the reading あ(く) is used."},"ので、外がすっかり",{w:"明るく",r:"あかるく",x:["あきるく","めいるく","あけるく"]},"なってから警察へ行き、事情を",{w:"説明",r:"せつめい",x:["せつみょう","せつあけ","せつあか"]},"した。",{w:"明くる日",r:"あくるひ",x:["めいくるひ","あきくるひ","みょうくるひ"]},"、刑事が事件の真相を",{w:"明かして",r:"あかして",x:["あけかして","めいかして","あきかして"]},"くれた。私が無関係なのは",{w:"明らか",r:"あきらか",x:["あからか","めいらか","あけらか"]},"で、ようやく",{w:"光明",r:"こうみょう",x:["こうあけ","こうあか","こうみん"]},"が見えた。"]},
 {k:"上",skip:"上せる (のぼせる) and 上す (のぼす) are left out because they are rarely used today.",en:"The head priest climbed the stone steps, went into the main hall, took off his outer robe and placed flowers on the altar. Then, in the wind blowing from upstream, he raised his hand to call his disciples and talked to them about their training. 'That's all for today,' he said.",
  parts:["お寺の",{w:"上人",r:"しょうにん",x:["うえびと","かみびと","じょうじん"],note:"上人 is a title for a respected Buddhist priest. ショウ is a rare reading of 上."},"は石段を",{w:"上って",r:"のぼって",x:["あがって","うえって","かみって"]},"本堂に",{w:"上がる",r:"あがる",x:["のぼがる","うえがる","じょうがる"]},"と、",{w:"上着",r:"うわぎ",x:["じょうぎ","かみぎ","あげぎ"]},"を脱ぎ、仏壇の",{w:"上",r:"うえ",x:["じょう","うわ","あげ"]},"に花を供えた。そして",{w:"川上",r:"かわかみ",x:["かわじょう","かわあげ","かわのぼ"]},"から吹く風の中で手を",{w:"上げて",r:"あげて",x:["のぼげて","うえげて","じょうげて"]},"弟子たちを呼び、修行の心得を話した。「今日は",{w:"以上",r:"いじょう",x:["いうえ","いかみ","いあげ"]},"だ」"]},
 {k:"合",en:"In rehearsals for a play about a battle, the two troupes worried about whether they would get along, but when they tried matching their voices in the choral scene it went surprisingly well, and everyone who had arranged their schedules to be there joined forces and saw it through to the end.",
  parts:[{w:"合戦",r:"かっせん",x:["がっせん", "ごうせん", "あいせん"]},"の場面を描く舞台の稽古で、二つの劇団は気が",{w:"合う",r:"あう",x:["ごう", "がっ", "あわう"]},"か心配だったが、",{w:"合唱",r:"がっしょう",x:["ごうしょう", "かっしょう", "あいしょう"]},"の場面で声を",{w:"合わして",r:"あわして",x:["ごうして", "がっして", "あいして"]},"みると驚くほどうまくいき、",{w:"都合",r:"つごう",x:["つがっ", "つあい", "とごう"]},"をつけて集まった全員が力を",{w:"合わせて",r:"あわせて",x:["ごうせて", "がっせて", "かっせて"]},"最後までやり遂げた。"]},
 {k:"食",en:"My brother had been fasting for his health, but he could not resist Mom's cooking and wolfed it down, took a scolding for it, and still happily ate breakfast the next morning.",
  parts:["健康のために",{w:"断食",r:"だんじき",x:["だんくい", "だんたべ", "たんじき"],note:"ジキ is the rarer on'yomi of 食. Learn it as part of the word 断食."},"をしていた兄は、母の料理につい",{w:"食って",r:"くって",x:["たって", "しょくって", "じきって"],note:"食う is a blunt, casual word for 食べる."},"しまい、小言を",{w:"食らい",r:"くらい",x:["たべらい", "しょくらい", "じきらい"],note:"食らう means to eat, but it is also used for receiving something unpleasant, such as a scolding."},"ながらも、翌朝は笑顔で",{w:"朝食",r:"ちょうしょく",x:["ちょうじき", "あさしょく", "ちょうたべ"]},"を",{w:"食べた",r:"たべた",x:["くべた", "しょくべた", "じきべた"]},"。"]},
];

/* ---------- challenge logic: easy = 5 random short sentences, hard = one long sentence ---------- */
let chMode="easy",chKey="mix",chItems=[],chHard=null,ci=0,cs=0,cres=[];
const KANJI_KEYS=Object.keys(POOL);
function drawRound(key){
  if(key==="mix"){
    return shuffle(KANJI_KEYS).slice(0,ROUND_N).map(k=>({...shuffle(POOL[k])[0],k}));
  }
  const pool=shuffle(POOL[key]).map(it=>({...it,k:key})),seen=new Set(),pick=[];
  for(const it of pool){if(pick.length<ROUND_N&&!seen.has(it.g)){seen.add(it.g);pick.push(it)}}
  for(const it of pool){if(pick.length<ROUND_N&&!pick.includes(it))pick.push(it)}
  return pick;
}
function explain(it,withWord){
  const pre=withWord?`<span lang="ja" style="font-family:var(--f-kanji)">${esc(it.w)}</span> · `:"";
  if(it.also)return `<span class="explain-line">${pre}<b>${esc(it.also.r)} ${it.also.r.includes(" / ")?"are":"is"} also correct.</b> ${esc(it.also.why)}</span>`;
  if(it.note)return `<span class="explain-line">${pre}${esc(it.note)}</span>`;
  return "";
}
function renderTabs(){
  const keys=["mix",...(chMode==="vhard"?VHARD.map(v=>v.k):KANJI_KEYS)];
  $("chalTabs").innerHTML=keys.map(k=>`<button id="ch-${k==="mix"?"mix":K.find(x=>x.k===k).id}" data-k="${k}" aria-pressed="${k===chKey}">${k==="mix"?(chMode==="easy"?"Mix":"Random"):k}</button>`).join("");
  $("chalMode").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===chMode));
}
$("chalTabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)startChal(b.dataset.k)});
$("chalMode").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;chMode=b.dataset.m;startChal((chMode==="vhard"?VHARD.map(v=>v.k):KANJI_KEYS).includes(chKey)?chKey:"mix")});
function startChal(key){
  chKey=key;ci=0;cs=0;cres=[];
  if(chMode==="easy"){chItems=drawRound(key)}
  else{
    const list=(chMode==="vhard"?VHARD:HARD).filter(h=>key==="mix"||h.k===key),fresh=list.filter(h=>h!==chHard);
    const from=fresh.length?fresh:list;chHard=from[Math.floor(Math.random()*from.length)];
    chItems=chHard.parts.filter(p=>typeof p!=="string");
  }
  renderTabs();
  const kd=K.find(x=>x.k===(chMode!=="easy"?chHard.k:key));
  $("chalTitle").textContent=chMode==="easy"?"Can you read these sentences?":chMode==="vhard"?"Can you read every reading?":"Can you read this sentence?";
  $("chalSub").textContent=chMode==="vhard"
    ?`${chHard.skip?`${chItems.length} of the ${kd.on.length+kd.kun.length}`:`All ${chItems.length}`} Jōyō readings of ${chHard.k} in one passage, each used once. Readings with different endings, like い(きる) and い(かす), count separately.${chHard.skip?" "+chHard.skip:""}`
    :chMode==="hard"
    ?`One longer sentence with ${chItems.length} words that use ${chHard.k}. ${key==="mix"?"A random kanji":"A random sentence"} every time.`
    :key==="mix"?`${ROUND_N} short sentences, each with a different kanji. A new set every round.`
    :`${key} has ${kd.on.length+kd.kun.length} readings in the Jōyō list. ${ROUND_N} short sentences, a new set every round.`;
  renderChal(null);
}
function easyHTML(it,state){
  const [a,b]=it.s.split("{}");
  return esc(a)+wordHTML(it,state)+esc(b);
}
function wordHTML(it,state){
  if(state==="cur")return `<span class="slot cur">${esc(it.w)}</span>`;
  if(state==="ok"||state==="ng")return `<ruby class="slot ${state}">${esc(it.w)}<rt>${it.r}</rt></ruby>`;
  if(state==="todo")return `<span class="slot">${esc(it.w)}</span>`;
  return esc(it.w);
}
function hardHTML(){
  let n=0;
  return chHard.parts.map(p=>{
    if(typeof p==="string")return esc(p);
    const i=n++;
    return wordHTML(p,i<ci?(cres[i]?"ok":"ng"):i===ci?"cur":"todo");
  }).join("");
}
function renderChal(last){
  const n=chItems.length;
  let body;
  if(ci<n){
    const it=chItems[ci],opts=shuffle([it.r,...it.x]);
    const lastLine=last?`<p class="last"><span class="${last.ok?"ok":"ng"}">${last.ok?"Correct.":"Not quite."}</span> ${esc(last.it.w)} = ${last.it.r} <span style="font-family:var(--f-mono);font-size:.8rem;color:var(--muted)">${romaji(last.it.r)}</span>${chMode==="easy"?`<br><span style="color:var(--muted)">${esc(last.it.en)}</span>`:""}${explain(last.it)}</p>`:`<p class="last"></p>`;
    body=`<div class="meta"><span>${chMode==="easy"?"Sentence":"Word"} ${ci+1} / ${n}</span><span>Score ${cs}</span></div>
     <div class="bar"><div style="width:${ci/n*100}%"></div></div>
     <p class="sent" lang="ja">${chMode==="easy"?easyHTML(it,"cur"):hardHTML()}</p>
     <div class="prompt"><span class="q">How is <b style="font-family:var(--f-kanji);color:var(--accent)">${esc(it.w)}</b> read here?</span></div>
     <div class="opts" id="chOpts">${opts.map((o,i)=>`<button id="copt-${i}" data-v="${o}">${o}<i>${romaji(o)}</i></button>`).join("")}</div>
     ${lastLine}`;
  }else{
    const label=chMode!=="easy"?`the ${chHard.k} ${chMode==="vhard"?"very hard":"hard"} challenge`:chKey==="mix"?"a mixed kanji round":`a ${chKey} round`;
    const text=chMode!=="easy"
      ?`I read ${cs}/${n} words in ${label} on Kanji Readings Quiz: one kanji, many readings, one sentence.\n${chHard.parts.map(p=>typeof p==="string"?p:p.w).join("")}\nCan you read it?${SHARE_URL?"\n"+SHARE_URL:""}\n#LearnJapanese #kanji`
      :`I read ${cs}/${n} kanji readings correctly in ${label} on Kanji Readings Quiz. Can you beat my score?${SHARE_URL?"\n"+SHARE_URL:""}\n#LearnJapanese #kanji`;
    const msg=cs===n?"Perfect. You read every one.":cs===n-1&&n>1?"Close. One reading caught you.":"These are tricky. Check the readings below and try again.";
    const list=chMode==="easy"
      ?`<ol class="results-list">${chItems.map((it,i)=>`<li class="${cres[i]?"":"ng"}"><span class="rs" lang="ja">${easyHTML(it,cres[i]?"ok":"ng")}</span><span class="re">${esc(it.en)}</span>${explain(it)}</li>`).join("")}</ol>`
      :`<p class="sent" lang="ja">${hardHTML()}</p><p class="sent-en">${esc(chHard.en)}</p>
        <ul class="breakdown">${chItems.map((p,i)=>`<li class="${cres[i]?"":"ng"}"><span>${esc(p.w)}</span>${p.r}</li>`).join("")}</ul>
        ${chItems.filter(p=>p.also||p.note).map(p=>explain(p,true)).join("")}`;
    body=`<div class="result">
      <span class="score">${cs} / ${n}</span>
      <p class="note">${msg}</p>
      ${list}
      <div class="share">
        <a class="primary" id="shareX" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Share on X</a>
        <button id="copyRes">Copy result</button>
        <button id="newSet">${chMode==="easy"?"New set":"Another sentence"}</button>
      </div>
      <p class="note" id="copyNote" aria-live="polite"></p>
      <textarea id="shareText" readonly hidden>${esc(text)}</textarea>
    </div>`;
  }
  $("chal").innerHTML=body;
  if(ci<n){$("chOpts").addEventListener("click",chAnswer)}
  else{
    $("newSet").addEventListener("click",()=>{
      if(chMode==="easy")startChal(chKey);
      else startChal(chKey);
    });
    $("copyRes").addEventListener("click",()=>{
      const t=$("shareText");
      const done=()=>{$("copyNote").textContent="Copied. Paste it anywhere to share."};
      const fallback=()=>{t.hidden=false;t.select();$("copyNote").textContent="Select the text above and copy it."};
      try{navigator.clipboard.writeText(t.value).then(done,fallback)}catch(e){fallback()}
    });
  }
}
function chAnswer(e){
  const b=e.target.closest("button");if(!b)return;
  const it=chItems[ci],ok=b.dataset.v===it.r;
  cres[ci]=ok;if(ok)cs++;ci++;
  renderChal({ok,it});
  const first=$("chal").querySelector(".opts button, .share a");if(first)first.focus({preventScroll:true});
}
startChal("mix");



if(cur){renderSheet();renderExamples();startChal(KANJI_KEYS.includes(cur.k)?cur.k:"mix")}
newRound();