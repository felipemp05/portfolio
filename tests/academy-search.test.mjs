import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lessonSearchTerms,matchesLesson,searchWords} from '../lib/academy-search.ts'

const lessons=JSON.parse(readFileSync(new URL('../content/academy-lessons.json',import.meta.url),'utf8'))
const categories={
 cybersecurity:{es:'Ciberseguridad',en:'Cybersecurity'},
 automation:{es:'Automatización',en:'Automation'},
 data:{es:'Análisis de datos',en:'Data analysis'},
 prompts:{es:'Prompts',en:'Prompt writing'},
 'applied-ai':{es:'IA aplicada',en:'Applied AI'},
}
function results(lang,q){
 return lessons.filter((l,i)=>matchesLesson({
  slug:l.slug,category:l.category,minutes:l.minutes,title:l.title[lang],summary:l.summary[lang],order:i+1,
  searchTerms:lessonSearchTerms(l,lang),
 },categories[l.category][lang],searchWords(q))).map(l=>l.slug)
}
const accounts=['cuentas-seguras-y-phishing']
const csv=['automatizacion-datos-confiables','primeros-datos-tablas-csv']
const ai=['ia-como-companera-de-depuracion','ia-para-escribir-pruebas-unitarias','ia-revision-contrato-api']
for(const lang of ['es','en']){
 test(lang+' glossary, exact acronyms, localized alias and false positives',()=>{
  for(const q of ['MFA','mfa?','phishing','2FA'])assert.deepEqual(results(lang,q),accounts)
  assert.deepEqual(results(lang,'CSV'),csv)
  assert.deepEqual(results(lang,'IA'),ai)
  assert.deepEqual(results(lang,'AI'),ai)
  assert.deepEqual(results(lang,lang==='es'?'inteligencia artificial':'artificial intelligence'),ai)
  assert.deepEqual(results(lang,lang==='es'?'MEDIANA':'MEDIAN'),['metricas-graficas-y-conclusiones'])
  assert.deepEqual(results(lang,'xqz-not-a-match'),[])
  assert.equal(results(lang,'').length,17)
  assert.deepEqual(results(lang,'MFA phishing'),accounts)
  assert.deepEqual(results(lang,'MFA CSV'),[])
  assert.deepEqual(results(lang,'LEFT JOIN'),['sql-relaciones-y-calidad'])
  assert.deepEqual(results(lang,'CI'),['automatizacion-ci-regresiones'])
  assert.deepEqual(results(lang,lang==='es'?'integración continua':'continuous integration'),['automatizacion-ci-regresiones'])
 })
}
test('catalog connects the same matcher and localized glossary index',()=>{
 const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
 assert.match(read('lib/academy.ts'),/searchTerms:lessonSearchTerms\(lesson,lang\)/)
 assert.match(read('components/academy/catalog.tsx'),/const words=searchWords\(query\)/)
 assert.match(read('components/academy/catalog.tsx'),/=>matchesLesson\(item,/)
 assert.deepEqual(results('es','AUTENTICACIÓN'),accounts)
 assert.deepEqual(results('en','Authentication'),accounts)
})
