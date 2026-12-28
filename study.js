const $=s=>document.querySelector(s), icons={
code:'M7 6l-5 6 5 6M17 6l5 6-5 6M14 4l-4 16',
info:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M12 11v6M12 7v.2',
cal:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18',
dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M8 8h.2M16 8h.2M12 12h.2M8 16h.2M16 16h.2',
search:'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14M15 15l6 6',
save:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z',next:'M9 6l6 6-6 6'}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const cats=['Všechny','Programování','Webové technologie','Pokročilé programování','Databáze'],colors=['','#77acff','#56deb0','#ffae69','#bf99ff']
const questions=`Algoritmizace|Vlastnosti algoritmů, časová a paměťová složitost, Big O
Programovací jazyky|Interpret, překladač, syntaxe, vývojové nástroje
Datové typy a struktury|Integer, string, boolean, pole, deklarace a inicializace
Podmínky, cykly a logika|If, else, switch, for, while, logické operátory
Soubory a vstup/výstup|Čtení, zápis, JSON, XML, bezpečnost vstupů, šifrování
Funkce|Parametry, deklarace, volání, návratové hodnoty
Webové prezentace a aplikace|Statický a dynamický web, komunikace klient–server
HTML|Struktura, značky, SEO, XML, přístupnost
CSS|Selektory, vlastnosti, SASS, box model, šablony
JavaScript|Syntaxe, DOM, události, klientské a serverové využití
PHP|Syntaxe, principy, HTTP/HTTPS, databáze
Typové algoritmy|Hrubá síla, rekurze, rozděl a panuj, hladové algoritmy
Řazení a vyhledávání|Třídicí algoritmy, binární vyhledávání, složitost
Teorie grafů|Druhy grafů, vlastnosti, implementace a algoritmy
Objektově orientované programování|Třídy, objekty, atributy, dědičnost, polymorfismus
Návrhové vzory|MVC, Factory, Facade, Singleton, Fluent Interface, DI
Testování a nasazení|Unit testy, hosting, virtualizace, Docker
Dokumentace a UML|Dokumentační komentáře, Class Diagram, Use Case Diagram
Databázový systém|DB, DBS, DBMS, architektura a databázové modely
Návrh databáze|Entity, vztahy, kardinalita, parcialita, ER diagram
Relační model dat|Relace, atributy, klíče, normalizace
Datové typy SQL a integritní omezení|INT, VARCHAR, DATE, PRIMARY KEY, FOREIGN KEY, NOT NULL
DML v SQL|INSERT, UPDATE, DELETE, SELECT, selekce a projekce
Části dotazu SELECT|JOIN, agregační funkce, GROUP BY, ORDER BY, LIMIT
Funkce a další struktury SQL|Podmínky, aliasy, datumové a řetězcové funkce`.split('\n').map((x,i)=>[i+1,...x.split('|'),i<6?1:i<11?2:i<18?3:4])
let category=0,saved=false,state={done:[],marks:[]},timer
try{state=JSON.parse(localStorage.software27)||state}catch{}
function toggle(key,n){
 const a=state[key]
 if(a.includes(n))a.splice(a.indexOf(n),1)
 else a.push(n)
 try{localStorage.software27=JSON.stringify(state)}catch{$('footer').firstChild.textContent='Ukládání není dostupné.'}
 render()
}
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function render(){
 updateQuizSummary()
 const total=state.done.length
 $('#score').textContent=total+' z 25 zvládnuto'
 $('#bar').style.width=$('#percent').textContent=total*4+'%'
 $('#saved').setAttribute('aria-pressed',saved)
 $('#filters').innerHTML=cats.map((c,i)=>`<button aria-pressed="${category===i}" onclick="category=${i};render()">${i?'<span class="dot" style="--c:'+colors[i]+'"></span>':''}${c}</button>`).join('')
 const rows=questions.filter(([n,t,d,c])=>(!category||category===c)&&(!saved||state.marks.includes(n))&&norm([String(n).padStart(2,'0'),t,d].join(' ')).includes(norm($('#search').value.trim())))
 $('#count').textContent=rows.length
 $('#list').innerHTML=rows.map(([n,t,d,c])=>`<div class="row" style="--c:${colors[c]}"><button class="open" onclick="show(${n})"><span class="num">${String(n).padStart(2,'0')}</span><span class="title">${state.done.includes(n)?'✓ ':''}${t}<span class="desc">${d}</span></span><span class="tag">${cats[c]}</span></button><button class="quick" onclick="beginQuiz(${n})" aria-label="Kvíz k tématu ${n}">${quizLabel(n)}</button><button aria-label="Uložit otázku ${n}" aria-pressed="${state.marks.includes(n)}" class="mark ${state.marks.includes(n)?'on':''}" onclick="toggle('marks',${n})">${icon('save')}</button><i onclick="show(${n})">${icon('next')}</i></div>`).join('')||'<p>Žádné otázky k zobrazení.</p><button onclick="saved=false;category=0;document.querySelector(\'#search\').value=\'\';render()">Zobrazit všechny</button>'
}
const modal=$('dialog'),body=$('article')
function display(html){
 clearInterval(timer)
 body.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function startTimer(min){
 clearInterval(timer)
 const end=Date.now()+min*60000
 function tick(){
 const s=Math.max(0,Math.ceil((end-Date.now())/1000))
 $('time').textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'Čas vypršel'
 if(!s)clearInterval(timer)
 }
 timer=setInterval(tick,250);tick()
}
const escapeText=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const minutes=['0–2','2–5','5–8','8–11','11–15']
function choosePage(index){
 document.querySelectorAll('.pages button').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
 document.querySelectorAll('.lesson').forEach((el,i)=>el.hidden=i!==index)
 $('#reading').scrollTop=0
}
function reveal(){
 $('#material').hidden=false
 $('#reveal').hidden=true
}
function present(){
 reveal()
 $('#phase').textContent='Odpověď'
 $('#prep').hidden=true
 $('#speak').textContent='Restartovat'
 startTimer(15)
 choosePage(0)
}
function show(n,exam=false){
 const [,t,d,c]=questions[n-1]
 const [a,b,e,p,q,r]=window.notes[n].map(escapeText)
 const {blocks,examples,oral}=window.depth[n]
 const outline=blocks.map(([title],i)=>`<li><span>${minutes[i]} min</span>${escapeText(title)}</li>`).join('')
 const explanation=blocks.map(([title,paragraph],i)=>`<section class="chapter"><small>${minutes[i]} MIN</small><h3>${escapeText(title)}</h3><p>${escapeText(paragraph)}</p></section>`).join('')
 const code=examples.map(([title,source,why],i)=>`<section class="chapter"><small>UKÁZKA 0${i+1}</small><h3>${escapeText(title)}</h3><pre><code>${escapeText(source)}</code></pre><p>${escapeText(why)}</p></section>`).join('')
 const followups=oral.map(([question,answer],i)=>`<details><summary>${i+1}. ${escapeText(question)}</summary><p>${escapeText(answer)}</p></details>`).join('')
 display(`<div class="topline"><small>${n} / 25 · ${cats[c]}</small><h2>${t}</h2></div>
 ${exam?`<div class="clock"><span id="phase">Příprava</span><time>15:00</time><span id="prep"><button onclick="startTimer(15)">Spustit 15 min</button><button onclick="startTimer(19)">19 min</button></span><button id="speak" onclick="present()">Začít odpověď</button></div>
 <div id="reveal"><p>${d}</p><p>Připrav si osnovu a jeden příklad. Na odpověď máš dalších 15 minut.</p><button class="primary" onclick="reveal()">Odkrýt materiály</button></div>`:''}
 <div id="material" ${exam?'hidden':''}>
 <div class="pages">${['Osnova','Výklad','Kód','Komise','Shrnutí'].map((name,i)=>`<button aria-pressed="${i===0}" onclick="choosePage(${i})">${name}</button>`).join('')}</div>
 <div id="reading" tabindex="0">
 <section class="lesson"><h3>Plán odpovědi na 15 minut</h3><p>${d}</p><ol>${outline}</ol><p>Časy jsou orientační. U příkladu projdi vstup, jednotlivé kroky a výsledek. Zkus změnit jednu podmínku a vysvětli dopad.</p><button class="primary" onclick="choosePage(1)">Přejít k výkladu →</button><button class="fromStudy" onclick="beginQuiz(${n})">Kvíz ABCD · 10 otázek</button></section>
 <section class="lesson" hidden>${explanation}<button onclick="choosePage(2)">Projít ukázky kódu →</button></section>
 <section class="lesson" hidden>${code}<button onclick="choosePage(3)">Vyzkoušet otázky komise →</button></section>
 <section class="lesson" hidden><h3>Na co se může komise zeptat?</h3><p>Nejdřív odpověz nahlas. Kliknutím na otázku si pak odkryješ vzorovou odpověď.</p>${followups}</section>
 <section class="lesson" hidden><h3>Rychlé opakování</h3><p>${a}</p><p>${b}</p><p>${e}</p><strong>Příklad</strong><pre>${p}</pre><p>${q}</p><details><summary>Ukázat odpověď</summary><p>${r}</p></details></section>
 </div></div>
 <div class="actions"><button class="primary" onclick="toggle('done',${n});modal.close()">${state.done.includes(n)?'Vrátit k učení':'Označit jako zvládnuté'}</button><button onclick="${exam?'draw()':'show('+(n%25+1)+')'}">${exam?'Losovat znovu':'Další otázka →'}</button></div>`)
}
function draw(){show(1+Math.floor(Math.random()*25),true)}
$('#stats').onclick=showStats
$('#draw').onclick=draw
$('#saved').onclick=()=>{saved=!saved;render()}
$('#search').oninput=render
$('#close').onclick=()=>modal.close()
modal.onclose=()=>clearInterval(timer)
$('#info').onclick=()=>display(`<small>17.–21. KVĚTNA 2027</small><h2>Jak probíhá zkouška?</h2><p>Losuješ jednu z 25 otázek. Na přípravu máš 15 minut, s navýšením přibližně 19 minut. Samotné zkoušení trvá standardně nejvýše 15 minut.</p><p>Losování na webu používá všech 25 otázek bez ohledu na filtry. Zavřením otázky se časovač zastaví.</p><h3>Šance při losování</h3>${cats.slice(1).map((x,i)=>'<p>'+x+' · '+[6,5,7,7][i]+' z 25 ('+[24,20,28,28][i]+' %)</p>').join('')}<a href="https://www.skolavdf.cz/file/2538ofssnygf5jigymo9dcjz9it8piww/it-kriteria-hodnoceni.pdf">Kritéria hodnocení školy ↗</a>`)
render()
