const quizKey='software27.quiz.v1'
let extraRuns=[], attempts={}, drafts={}, storageOK=true
try {
 const data=JSON.parse(localStorage.getItem(quizKey)||'{}')
 extraRuns=data.extraRuns||[]
 attempts=data.attempts||{}
 drafts=data.drafts||{}
} catch { storageOK=false }
function persistQuiz(){
 try{
  localStorage.setItem(quizKey,JSON.stringify({attempts,drafts,extraRuns}))
  storageOK=true
 }catch{storageOK=false}
 render()
}
function mix(values){
 const a=values.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function quizLabel(n){
 if(drafts[n])return 'Kvíz '+(drafts[n].pos+1)+'/10'
 const last=attempts[n]?.at(-1)
 return last?'Kvíz · '+last.score*10+' %':'Kvíz'
}
// Positive keys identify the original ten-question topic quizzes.
const modeName=n=>n===-1?'Náhodný kvíz':'Moje chyby'
const modeKey=n=>n===-1?'mix':'errors'
const poolFor=n=>quizPool(modeKey(n),attempts,extraRuns)
const records=n=>n>0?(attempts[n]||[]):extraRuns.filter(r=>r.mode===modeKey(n))
const pairFor=(n,id)=>n>0?[n,id]:id
function totals(list){
 const count=list.length, right=list.reduce((s,x)=>s+x.score,0)
 const size=list.reduce((s,x)=>s+x.order.length,0)
 const pct=size?(right*100/size).toLocaleString('cs-CZ',{maximumFractionDigits:2})+' %':'—'
 return {count,right,size,pct}
}
function allResults(){
 const list=Object.values(attempts).flat().concat(extraRuns)
 const topics=new Set(Object.keys(attempts).map(Number))
 for(const run of extraRuns)for(const [topic] of run.order)topics.add(topic)
 return {...totals(list),topics:topics.size}
}
function updateQuizSummary(){
 const {count,pct,topics}=allResults()
 $('#quizSummary').textContent=count?topics+' z 25 témat · Úspěšnost '+pct:'25 témat · 250 otázek'
 $('#errorQuiz').textContent='Moje chyby · '+poolFor(-2).length
}
function configure(n){
 const max=poolFor(n).length, run=drafts[n]
 const resume=run?`<div class="resume"><p>Rozpracovaný kvíz · otázka ${run.pos+1} z ${run.order.length}</p><button class="primary" onclick="showItem(${n},drafts[${n}])">Pokračovat →</button></div>`:''
 const presets=[...new Set([5,10,25,50,100,max].filter(x=>x<=max))]
 const form=max?`<form onsubmit="event.preventDefault();startCustom(${n})">
 <div class="amount"><label for="amount">Počet otázek</label><input id="amount" type="number" inputmode="numeric" min="1" max="${max}" step="1" required value="${Math.min(max,10)}"><span>z ${max}</span></div>
 <div class="presets">${presets.map(k=>`<button type="button" onclick="document.getElementById('amount').value=${k}">${k===max?'Všechny ('+k+')':k}</button>`).join('')}</div>
 <button class="primary" type="submit">${run?'Začít nový kvíz':'Spustit kvíz'} →</button></form>`
 :'<p>Teď nemáš žádné chyby k opravě. Jakmile v dokončeném kvízu odpovíš špatně, otázka se tu objeví.</p><button class="primary" onclick="configure(-1)">Zkusit náhodný kvíz →</button>'
 quizView(`<small>KVÍZY ABCD</small><h2>${modeName(n)}</h2>${resume}
 <p>${n===-1?'Losuj bez opakování z 250 otázek napříč všemi 25 tématy.':'Procvič si otázky, u kterých byla tvoje poslední odpověď chybná. Po správné odpovědi v dokončeném kvízu ze seznamu zmizí.'}</p>${form}`)
}
function startCustom(n){
 const pool=poolFor(n), size=Number($('#amount').value)
 if(!Number.isInteger(size)||size<1||size>pool.length)return
 if(drafts[n]&&!confirm('Nový kvíz nahradí rozpracovaný pokus v tomto režimu. Pokračovat?'))return
 const order=samplePool(pool,size)
 drafts[n]={pos:0,order,options:order.map(()=>mix([1,2,3,4])),picks:[]}
 persistQuiz()
 showItem(n,drafts[n])
}
function quizView(html){
 display('<div class="quizview">'+(storageOK?'':'<p role="alert">Ukládání není dostupné. Výsledky zůstanou jen do obnovení stránky.</p>')+html+'</div>')
 const heading=$('.quizview h2')
 heading.tabIndex=-1
 heading.focus({preventScroll:true})
}
function beginQuiz(n){
 if(!drafts[n]){
  drafts[n]={pos:0,order:mix(window.quiz[n].map((_,i)=>i)),options:window.quiz[n].map(()=>mix([1,2,3,4])),picks:[]}
  persistQuiz()
 }
 showItem(n,drafts[n])
}
function showItem(n,run){
 const i=run.pos, size=run.order.length, last=i===size-1
 const [topic,id]=pairFor(n,run.order[i])
 const q=window.quiz[topic][id], choice=run.picks[i]
 const buttons=run.options[i].map((k,j)=>{
  const mark=choice?(k===1?'correct':k===choice?'wrong':''):''
  return `<button class="option ${mark}" ${choice?'disabled':''} onclick="pick(${n},${i},${k})"><span>${'ABCD'[j]}</span><div>${escapeText(q[k])}</div>${mark?'<strong>'+(k===1?'✓':'×')+'</strong>':''}</button>`
 }).join('')
 const feedback=choice?`<div role="status" class="explain ${choice===1?'correct':'wrong'}"><strong>${choice===1?'Správně!':'Správná odpověď je '+ 'ABCD'[run.options[i].indexOf(1)]+'.'}</strong><p>${escapeText(q[5])}</p></div>
 <button class="primary forward" onclick="${last?'reviewQuiz('+n+')':'advanceQuiz('+n+','+i+')'}">${last?'Zobrazit výsledek':'Další otázka'} →</button>`:'<p class="hint">Vyber jednu odpověď nebo stiskni klávesu A až D. Potom se zobrazí vysvětlení.</p>'
 quizView(`<small>${n>0?'KVÍZ · '+n+'. '+questions[n-1][1]:modeName(n)}</small>
 ${n<0?'<p class="sourceTopic">'+topic+'. '+questions[topic-1][1]+'</p>':''}
 <div class="counter"><span>Otázka ${i+1} z ${size}</span><em>Správně ${run.picks.filter(x=>x===1).length}</em></div>
 <div class="segments" style="gap:${size>50?0:size>20?2:5}px">${run.order.map((_,j)=>`<span class="${run.picks[j]?(run.picks[j]===1?'yes':'no'):j===i?'current':''}"></span>`).join('')}</div>
 <h2>${escapeText(q[0])}</h2><div class="options">${buttons}</div>${feedback}`)
 if(choice) $('.forward').focus()
}
function pick(n,i,k){
 const run=drafts[n]
 if(!run||i!==run.pos||run.picks[i]||!run.options[i].includes(k))return
 run.picks.push(k)
 if(i===run.order.length-1){
  const score=run.picks.filter(x=>x===1).length
  const record={score,when:Date.now(),order:run.order,picks:run.picks}
  if(n>0)(attempts[n]??=[]).push(record)
  else extraRuns.push({...record,mode:modeKey(n)})
  delete drafts[n]
 }
 persistQuiz()
 showItem(n,run)
}
function advanceQuiz(n,i){
 const run=drafts[n]
 if(!run||run.pos!==i||!run.picks[i]||i>=run.order.length-1)return
 run.pos++
 persistQuiz()
 showItem(n,run)
}
function reviewQuiz(n,index=records(n).length-1){
 const record=records(n)[index]
 const errors=record.order.map((item,i)=>{
  const [topic,id]=pairFor(n,item)
  const q=window.quiz[topic][id], k=record.picks[i]
  return k===1?'':`<details><summary>${escapeText(q[0])}</summary><p class="miss">Tvoje volba · ${escapeText(q[k])}</p><p><em>Správně · ${escapeText(q[1])}</em></p><p>${escapeText(q[5])}</p><button onclick="show(${topic})">Výklad · ${questions[topic-1][1]}</button></details>`
 }).join('')
 quizView(`<small>VÝSLEDEK · POKUS ${index+1}</small><h2>${n>0?questions[n-1][1]:modeName(n)}</h2>
 <div class="result"><strong>${totals([record]).pct}</strong><span>${record.score} z ${record.order.length} správně</span></div>
 <div class="controls">${n>0?`<button class="primary" onclick="beginQuiz(${n})">${drafts[n]?'Pokračovat':'Zkusit znovu'}</button><button onclick="show(${n})">Výklad</button>`:'<button class="primary" onclick="configure(-1)">Náhodný kvíz</button>'}
 ${poolFor(-2).length?'<button onclick="configure(-2)">Procvičit chyby</button>':''}<button onclick="showStats()">Statistiky</button></div>
 ${errors?'<h3>Chyby k zopakování</h3>'+errors:'<p>Všechny odpovědi máš správně.</p>'}`)
}
function historyButtons(n,list){
 return list.map((r,i)=>`<button onclick="reviewQuiz(${n},${i})">#${i+1} · ${new Date(r.when).toLocaleDateString('cs-CZ')} · ${r.score}/${r.order.length} · ${totals([r]).pct} →</button>`).reverse().join('')
}
function showStats(){
 const {count,right,size,pct,topics}=allResults()
 const custom=[-1,-2].map(n=>{
  const list=records(n)
  return `<details><summary>${modeName(n)}<em>${totals(list).pct}</em></summary><p>Dokončené pokusy · ${list.length}</p><button onclick="configure(${n})">Otevřít režim</button><div class="history">${historyButtons(n,list)}</div></details>`
 }).join('')
 const rows=questions.map(([n,t])=>{
  const list=records(n), stats=totals(list)
  const best=list.reduce((max,x)=>Math.max(max,x.score),0)
  const history=historyButtons(n,list)
  return `<details><summary>${n}. ${t}<em>${stats.pct}</em></summary>
  <p>${list.length?'Pokusů '+list.length+' · Nejlepší '+best*10+' % · Poslední '+list.at(-1).score*10+' %':'Zatím bez výsledku.'}</p>
  <button class="primary" onclick="beginQuiz(${n})">${drafts[n]?'Pokračovat v kvízu':'Spustit kvíz'}</button>
  ${history?'<h4>Historie a rozbor chyb</h4><div class="history">'+history+'</div>':''}</details>`
 }).join('')
 quizView(`<small>KVÍZY ABCD</small><h2>Statistiky úspěšnosti</h2>
 <div class="result"><strong>${pct}</strong><span>${count?right+' z '+size+' správně':'Zatím žádný dokončený kvíz'}</span></div>
 <p>Dokončené pokusy · ${count}<br>Vyzkoušená témata · ${topics} z 25</p>
 <p>Celková úspěšnost počítá každou odpověď z dokončených kvízů. Rozklikni režim nebo téma pro historii a chyby.</p>
 ${custom}<h3>Samostatné kvízy podle témat</h3>${rows}`)
}
document.addEventListener('keydown',event=>{
 if(event.repeat||event.ctrlKey||event.metaKey||event.altKey||!modal.open)return
 const index='abcd'.indexOf(event.key.toLowerCase())
 if(index<0)return
 const option=document.querySelectorAll('.quizview .option')[index]
 if(option&&!option.disabled){
  event.preventDefault()
  option.click()
 }
})
