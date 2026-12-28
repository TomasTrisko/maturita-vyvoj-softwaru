const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const window = {notes:{},depth:{},quiz:{}}
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8')
for (const [,file] of read('index.html').matchAll(/<script src="([^"?]+)/g)) {
  const script = new vm.Script(read(file),{filename:file})
  if (!['study.js','quiz.js'].includes(file)) script.runInNewContext({window})
}
const seen = new Set()
function checkRows(rows,count,width) {
  assert.equal(rows.length,count)
  for (const row of rows) {
    assert.equal(row.length,width)
    assert.ok(row.every(x=>typeof x==='string' && x.trim()))
  }
}
for(let n=1;n<=25;n++){
  const {blocks,examples,oral}=window.depth[n]
  checkRows(blocks,5,2)
  checkRows(examples,2,3)
  checkRows(oral,6,2)
  checkRows([window.notes[n]],1,6)
  checkRows(window.quiz[n],10,6)
  for(const [prompt,...rest] of window.quiz[n]){
    const normalize=s=>s.trim().replace(/\s+/g,' ').toLowerCase()
    assert.equal(new Set(rest.slice(0,4).map(x=>x.trim())).size,4,prompt)
    assert.ok(!seen.has(normalize(prompt)),prompt)
    seen.add(normalize(prompt))
  }
}
console.log('OK · 25 témat · '+seen.size+' kvízových otázek')

const context = {window}
vm.runInNewContext(read('pool.js'),context)
const pool = context.quizPool('mix')
assert.equal(pool.length,250)
for(const count of [1,9,25,100,250]){
  const sample=context.samplePool(pool,count)
  assert.equal(sample.length,count)
  assert.equal(new Set(sample.map(String)).size,count)
}
const previous={1:[{when:1,order:[2,3],picks:[2,1]}]}
const repair={when:2,order:[[1,2]],picks:[1]}
const again={when:3,order:[[1,2]],picks:[4]}
assert.equal(String(context.quizPool('errors',previous)),'1,2')
assert.equal(context.quizPool('errors',previous,[repair]).length,0)
assert.equal(String(context.quizPool('errors',previous,[again,repair])),'1,2')
console.log('OK · Náhodný výběr a oprava chyb')
