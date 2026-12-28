const quizKey='software27.quiz.v1'
let attempts={}, drafts={}, storageOK=true
try {
 const data=JSON.parse(localStorage.getItem(quizKey)||'{}')
 attempts=data.attempts||{}
 drafts=data.drafts||{}
} catch { storageOK=false }
function persistQuiz(){
 try{
  localStorage.setItem(quizKey,JSON.stringify({attempts,drafts}))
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
function totals(list){
 const count=list.length, right=list.reduce((s,x)=>s+x.score,0)
 return {count,right,pct:count?Math.round(right*10/count)+' %':'—'}
}
function updateQuizSummary(){
 const {count,pct}=totals(Object.values(attempts).flat())
 $('#quizSummary').textContent=count?Object.keys(attempts).length+' z 25 témat · Úspěšnost '+pct:'25 témat · 250 otázek'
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
 const i=run.pos, q=window.quiz[n][run.order[i]], choice=run.picks[i]
 const buttons=run.options[i].map((k,j)=>{
  const mark=choice?(k===1?'correct':k===choice?'wrong':''):''
  return `<button class="option ${mark}" ${choice?'disabled':''} onclick="pick(${n},${i},${k})"><span>${'ABCD'[j]}</span><div>${escapeText(q[k])}</div>${mark?'<strong>'+(k===1?'✓':'×')+'</strong>':''}</button>`
 }).join('')
 const feedback=choice?`<div role="status" class="explain ${choice===1?'correct':'wrong'}"><strong>${choice===1?'Správně!':'Správná odpověď je '+ 'ABCD'[run.options[i].indexOf(1)]+'.'}</strong><p>${escapeText(q[5])}</p></div>
 <button class="primary forward" onclick="${i===9?'reviewQuiz('+n+')':'advanceQuiz('+n+','+i+')'}">${i===9?'Zobrazit výsledek':'Další otázka'} →</button>`:'<p class="hint">Vyber jednu odpověď nebo stiskni klávesu A až D. Potom se zobrazí vysvětlení.</p>'
 quizView(`<small>KVÍZ · ${n}. ${questions[n-1][1]}</small>
 <div class="counter"><span>Otázka ${i+1} z 10</span><em>Správně ${run.picks.filter(x=>x===1).length}</em></div>
 <div class="segments">${run.order.map((_,j)=>`<span class="${run.picks[j]?(run.picks[j]===1?'yes':'no'):j===i?'current':''}"></span>`).join('')}</div>
 <h2>${escapeText(q[0])}</h2><div class="options">${buttons}</div>${feedback}`)
 if(choice) $('.forward').focus()
}
function pick(n,i,k){
 const run=drafts[n]
 if(!run||i!==run.pos||run.picks[i]||!run.options[i].includes(k))return
 run.picks.push(k)
 if(i===9){
  const score=run.picks.filter(x=>x===1).length
  ;(attempts[n]??=[]).push({score,when:Date.now(),order:run.order,picks:run.picks})
  delete drafts[n]
 }
 persistQuiz()
 showItem(n,run)
}
function advanceQuiz(n,i){
 const run=drafts[n]
 if(!run||run.pos!==i||!run.picks[i]||i>=9)return
 run.pos++
 persistQuiz()
 showItem(n,run)
}
function reviewQuiz(n,index=attempts[n].length-1){
 const record=attempts[n][index]
 const errors=record.order.map((id,i)=>{
  const q=window.quiz[n][id], k=record.picks[i]
  return k===1?'':`<details><summary>${escapeText(q[0])}</summary><p class="miss">Tvoje volba · ${escapeText(q[k])}</p><p><em>Správně · ${escapeText(q[1])}</em></p><p>${escapeText(q[5])}</p></details>`
 }).join('')
 quizView(`<small>VÝSLEDEK · POKUS ${index+1}</small><h2>${questions[n-1][1]}</h2>
 <div class="result"><strong>${record.score*10} %</strong><span>${record.score} z 10 správně</span></div>
 <div class="controls"><button class="primary" onclick="beginQuiz(${n})">${drafts[n]?'Pokračovat':'Zkusit znovu'}</button><button onclick="show(${n})">Výklad</button><button onclick="showStats()">Statistiky</button></div>
 ${errors?'<h3>Chyby k zopakování</h3>'+errors:'<p>Všech deset odpovědí máš správně.</p>'}`)
}
function showStats(){
 const all=Object.values(attempts).flat()
 const {count,right,pct}=totals(all)
 const rows=questions.map(([n,t])=>{
  const list=attempts[n]||[], stats=totals(list)
  const best=list.reduce((max,x)=>Math.max(max,x.score),0)
  const history=list.map((r,i)=>`<button onclick="reviewQuiz(${n},${i})">#${i+1} · ${new Date(r.when).toLocaleDateString('cs-CZ')} · ${r.score*10} % →</button>`).reverse().join('')
  return `<details><summary>${n}. ${t}<em>${stats.pct}</em></summary>
  <p>${list.length?'Pokusů '+list.length+' · Nejlepší '+best*10+' % · Poslední '+list.at(-1).score*10+' %':'Zatím bez výsledku.'}</p>
  <button class="primary" onclick="beginQuiz(${n})">${drafts[n]?'Pokračovat v kvízu':'Spustit kvíz'}</button>
  ${history?'<h4>Historie a rozbor chyb</h4><div class="history">'+history+'</div>':''}</details>`
 }).join('')
 quizView(`<small>KVÍZY ABCD</small><h2>Statistiky úspěšnosti</h2>
 <div class="result"><strong>${pct}</strong><span>${count?right+' z '+count*10+' správně':'Zatím žádný dokončený kvíz'}</span></div>
 <p>Dokončené pokusy · ${count}<br>Vyzkoušená témata · ${Object.keys(attempts).length} z 25</p>
 <p>Úspěšnost zahrnuje všechny dokončené pokusy v tomto prohlížeči. Rozklikni téma pro historii a chyby.</p>${rows}`)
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
