import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=(file)=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const lessons=JSON.parse(read('content/academy-lessons.json'))
const news=JSON.parse(read('content/academy-news.json'))
const categories=['cybersecurity','automation','data','prompts','applied-ai']
const locales=['es','en']
const bilingual=(field)=>{for(const locale of locales)assert.ok(typeof field[locale]==='string'&&field[locale].trim().length>0)}
test('edition has 17 complete lessons and progressive topic paths',()=>{
 assert.equal(lessons.length,17)
 assert.equal(new Set(lessons.map(l=>l.slug)).size,17)
 for(const category of categories)assert.equal(lessons.filter(l=>l.category===category).length,['automation','data'].includes(category)?4:3)
 assert.equal(lessons.at(-2).slug,'sql-relaciones-y-calidad')
 assert.equal(lessons.at(-1).slug,'automatizacion-ci-regresiones')
 for(const category of categories){const path=lessons.filter(l=>l.category===category);assert.ok(path.slice(0,2).every(l=>!l.level));assert.ok(path.slice(2).every(l=>l.level==='applied'))}
 for(const lesson of lessons){
  assert.match(lesson.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.ok(lesson.minutes>=5);bilingual(lesson.title);bilingual(lesson.summary)
  assert.ok(lesson.sections.length>=4)
  for(const section of lesson.sections){
   bilingual(section.title);for(const lang of locales){assert.ok(section.body[lang].length>=1);for(const paragraph of section.body[lang])assert.ok(paragraph.trim().length>20)}
   if(section.code){assert.ok(['python','text'].includes(section.code.language));assert.ok(section.code.text.length>30);bilingual(section.code.expected);if(section.code.localizedText)bilingual(section.code.localizedText)}
  }
  assert.ok(lesson.glossary.length>=3);for(const term of lesson.glossary){bilingual(term.term);bilingual(term.definition)}
  bilingual(lesson.exercise.question);bilingual(lesson.exercise.answer)
  assert.ok(lesson.sources.length);for(const source of lesson.sources){assert.equal(new URL(source.url).protocol,'https:');assert.ok(source.title);assert.equal(source.accessed,lesson.level==='applied'?'2026-12-31':'2026-12-30')}
 }
})
test('each lesson has accessible interactive practice and a distinct quiz',()=>{
 const practice=read('components/academy/practice.tsx')+read('components/academy/technical-lab.tsx')
 for(const lesson of lessons)assert.ok(practice.includes('"'+lesson.slug+'":{'),lesson.slug)
 for(const widget of ['Cyber','Automation','DataLab','Prompts','AppliedAI'])assert.ok(practice.includes('function '+widget+'('))
 assert.match(practice,/role="status"/);assert.match(practice,/aria-pressed/);assert.doesNotMatch(practice,/fetch\(|localStorage|eval\(|new Function/)
})
test('dated curated bulletin has six unique sourced items and all four categories',()=>{
 const component=read('components/academy/news.tsx')
 const edition=component.match(/const NEWS_EDITION_DATE="(\d{4}-\d{2}-\d{2})"/)?.[1]
 assert.equal(edition,'2026-12-31');assert.match(component,/dateTime=\{NEWS_EDITION_DATE\}/)
 assert.equal(news.length,6);assert.equal(new Set(news.map(n=>n.id)).size,6)
 assert.equal(new Set(news.map(n=>n.source.url)).size,6)
 assert.deepEqual(news.map(n=>n.date),[...news.map(n=>n.date)].sort().reverse())
 const archived=JSON.parse(read('content/academy-news-archive-2026-12-30.json'))
 assert.equal(archived.length,6)
 const originalIds=new Set(archived.map(n=>n.id))
 assert.equal(news.filter(n=>!originalIds.has(n.id)).length,5)
 for(const category of ['ai','cybersecurity','technology','opensource'])assert.ok(news.some(n=>n.category===category))
 for(const item of news){assert.match(item.date,/^2026-12-\d{2}$/);assert.ok(item.date<=edition);bilingual(item.title);bilingual(item.summary);bilingual(item.why);assert.equal(new URL(item.source.url).protocol,'https:');assert.ok(item.source.title)}
})

test('learning, projects and news have distinct route navigation and static lesson links',()=>{
 const nav=read('components/navigation/tech-header.tsx')
 assert.ok(nav.includes('sectionPath(lang,item.key)'));assert.ok(nav.includes('aria-current='))
 for(const route of ['app/(es)/lab/blog/noticias/page.tsx','app/(en)/en/lab/blog/news/page.tsx'])assert.match(read(route),/newsMetadata/)
 const index=read('components/academy/index.tsx')
 assert.doesNotMatch(index,/NEWS\.map|academy-news-card/)
 assert.match(index,/id="boletin"/);assert.match(index,/id="noticias"/)
 const catalog=read('components/academy/catalog.tsx')
 assert.match(catalog,/useState<LessonCategory\|null>\(null\)/)
 assert.match(catalog,/aria-expanded=\{expanded\}/)
 assert.match(catalog,/aria-controls=\{panelId\}/)
 assert.match(catalog,/hidden=\{!expanded\}/)
 assert.match(catalog,/all\.map\(item=>/)
 const lab=read('components/portfolio/laboratory.tsx')
 assert.match(lab,/<TechHeader lang=\{lang\} active="lab"\/>/)
 assert.doesNotMatch(lab,/Blog y academia|lab-academy-callout/)
})
