const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || "playwright")
import assert from 'node:assert/strict'
import fs from 'node:fs'
const base=process.env.ACADEMY_BASE_URL || 'http://127.0.0.1:41758'
const screenshotDir=process.env.ACADEMY_SCREENSHOT_DIR
const lessons=JSON.parse(fs.readFileSync(new URL('../content/academy-lessons.json',import.meta.url),'utf8'))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})
const results={checks:0,errors:[],routes:[],screenshots:[]}
function ok(condition,label){assert.ok(condition,label);results.checks++}
const ctx=await browser.newContext({viewport:{width:1440,height:960},locale:'es-CO',reducedMotion:'reduce'})
const page=await ctx.newPage()
page.on('pageerror',error=>results.errors.push(String(error)))
const external=[]
page.on('request',req=>{if(!req.url().startsWith(base)&&!req.url().startsWith('data:')&&!req.url().startsWith('blob:'))external.push(req.url())})
const routeList=['/','/en','/lab','/en/lab','/lab/blog','/en/lab/blog',...lessons.flatMap(l=>['/lab/blog/'+l.slug,'/en/lab/blog/'+l.slug])]
for(const route of routeList){
 const response=await ctx.request.get(base+route);ok(response.status()===200,'200 '+route)
 const html=await response.text();ok(html.includes('rel="canonical"'),'canonical '+route);ok(html.includes('https://www.felipemp.dev'+(route==='/'?'':route)),'canonical destination '+route)
 results.routes.push(route)
}
for(const route of ['/demobioruta/index.html','/demobioruta-web/index.html']){
 const response=await ctx.request.get(base+route);ok(response.status()===200,route);ok(response.headers()['x-robots-tag']?.includes('noindex'),route+' noindex');ok(response.headers()['content-security-policy']?.includes("connect-src 'none'"),route+' privacy')
}
const sm=await(await ctx.request.get(base+'/sitemap.xml')).text();ok((sm.match(/<loc>/g)||[]).length===26,'sitemap 26');ok(!sm.includes('demobioruta'),'demos excluded');const contact=await ctx.request.get(base+'/api/contact');ok(contact.status()===200&&typeof (await contact.json()).available==='boolean','contact GET health unchanged')
ok((await ctx.request.get(base+'/lab/blog/not-a-lesson')).status()===404,'unknown ES slug');ok((await ctx.request.get(base+'/en/lab/blog/not-a-lesson')).status()===404,'unknown EN slug')
async function overflow(label){const dim=await page.evaluate(()=>({c:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));ok(dim.s<=dim.c+1,'no horizontal overflow '+label+' '+JSON.stringify(dim))}
for(const lang of ['es','en']){
 const root=lang==='es'?'/lab':'/en/lab',path=root+'/blog'
 for(const w of [320,390,768,1440]){
  await page.setViewportSize({width:w,height:w<500?844:960})
  await page.goto(base+path)
  await page.waitForSelector('.academy-lesson-card')
  ok(await page.locator('.academy-lesson-card').count()===10,lang+' 10 cards')
  ok(await page.locator('.academy-news-card').count()===6,lang+' 6 news')
  await overflow(lang+' index '+w)
  await page.locator('.academy-topic-filters button').nth(1).click()
  ok(await page.locator('.academy-lesson-card').count()===2,lang+' category '+w)
  for(let i=2;i<=5;i++){await page.locator('.academy-topic-filters button').nth(i).click();ok(await page.locator('.academy-lesson-card').count()===2,lang+' topic '+i+' '+w)}
  await page.locator('.academy-topic-filters button').first().click()
  const query=page.locator('input[type=search]')
  await query.fill(lang==='es'?'prompts':'prompt');ok((await page.locator('.academy-lesson-card').count())>=2,'search '+lang)
  await query.fill('xqz-not-a-match');ok(await page.locator('.academy-lesson-card').count()===0,'empty search')
  await page.locator('.academy-empty button').click();ok(await page.locator('.academy-lesson-card').count()===10,'reset filters')
  const short=await page.locator('.academy-topic-filters button').evaluateAll(nodes=>nodes.filter(n=>n.getBoundingClientRect().height<43).length);ok(short===0,'44px targets')
  if(screenshotDir&&lang==='es'&&[390,1440].includes(w)){await page.screenshot({path:screenshotDir+'/academy-index-'+w+'.png',fullPage:true});results.screenshots.push('academy-index-'+w+'.png')}
 }
 await page.setViewportSize({width:390,height:844})
 await page.goto(base+root);ok(await page.locator('a[href="'+path+'"]').count()>=2,'lab entry '+lang)
 await page.locator('.lab-academy-callout a').click();await page.waitForURL('**'+path);ok(await page.locator('.academy-lesson-card').count()===10,'entry from real lab '+lang)
 const correct=[1,2,0,1,2,0,1,2,0,1]
 for(let i=0;i<lessons.length;i++){
  const l=lessons[i],route=path+'/'+l.slug
  await page.goto(base+route);await page.waitForSelector('#microlab')
  ok(await page.locator('h1').count()===1,'one h1 '+l.slug)
  ok((await page.locator('h1').textContent())===l.title[lang],'localized title')
  ok(await page.locator('.academy-reading-section').count()>=7,'reading sections')
  ok(await page.locator('.academy-sources a').count()===l.sources.length,'source count')
  ok(await page.locator('.academy-sources a').evaluateAll(nodes=>nodes.every(n=>n.rel.includes('noopener')&&n.target==='_blank')),'safe source links')
  ok(await page.locator('.academy-nav a[href="'+(lang==='es'?'/en/lab/blog':'/lab/blog')+'/'+l.slug+'"]').count()===1,'translated counterpart')
  await overflow(lang+' article '+i)
  const quiz=page.locator('.academy-quiz-choices button')
  ok(await quiz.count()===3,'three choices')
  await quiz.nth((correct[i]+1)%3).click();ok((await page.locator('.academy-quiz .academy-feedback').textContent()).includes(lang==='es'?'Casi.':'Not quite.'),'wrong feedback')
  await quiz.nth(correct[i]).focus();await page.keyboard.press('Enter');ok((await page.locator('.academy-quiz .academy-feedback').textContent()).includes(lang==='es'?'¡Bien hecho!':'Well done!'),'keyboard correct feedback')
  ok(await quiz.nth(correct[i]).getAttribute('aria-pressed')==='true','selected state')
  const lab=page.locator('.academy-lab-inner')
  if(i===0||i===1){const checks=lab.locator('input[type=checkbox]');const indexes=i===0?[0,1,3]:[1,2];for(const x of indexes)await checks.nth(x).check();ok((await lab.locator('[role=status]').textContent()).includes(i===0?'3/3':'2/2'),'defensive feedback')}
  if(i===2||i===3){const checks=lab.locator('input[type=checkbox]');for(let k=0;k<3;k++)await checks.nth(k).check();await lab.locator('.academy-action').click();ok(await lab.locator('.academy-lab-table>div').count()===5,'dry run rows');ok((await lab.locator('.academy-preview').textContent()).includes(i===2?'images/':'20 min'),'expected preview result')}
  if(i===4){const checks=lab.locator('input[type=checkbox]');await checks.nth(0).check();ok((await lab.locator('.academy-metrics').textContent()).includes('60 min'),'cleaned 60');await checks.nth(1).check();ok((await lab.locator('.academy-metrics').textContent()).includes('75 min'),'new record 75')}
  if(i===5){const slider=lab.locator('input[type=range]');await slider.focus();await page.keyboard.press('Home');ok((await lab.locator('.academy-metrics').textContent()).includes('50 min'),'range live 50');await page.keyboard.press('End');ok((await lab.locator('.academy-metrics').textContent()).includes('170 min'),'range live 170')}
  if(i===6){const checks=lab.locator('input[type=checkbox]');for(let k=0;k<4;k++)await checks.nth(k).check();ok((await lab.locator('.academy-prompt').textContent()).includes('4/4'),'all prompt parts')}
  if(i===7){await lab.locator('.academy-inline-buttons button').nth(0).click();ok((await lab.locator('.academy-preview').textContent()).includes('75%'),'version A');await lab.locator('.academy-inline-buttons button').nth(1).click();ok((await lab.locator('.academy-preview').textContent()).includes('100%'),'version B')}
  if(i>=8){await lab.locator('.academy-inline-buttons button').nth(0).click();await lab.locator('.academy-action').click();ok((await lab.locator('.academy-preview').textContent()).includes(i===8?'2/3':'4/5'),'bad fix catches test');await lab.locator('.academy-inline-buttons button').nth(1).click();await lab.locator('.academy-action').click();ok((await lab.locator('.academy-preview').textContent()).includes(i===8?'3/3':'5/5'),'right fix passes')}
  if(screenshotDir&&lang==='es'&&i===5){await page.locator('#microlab').screenshot({path:screenshotDir+'/academy-interactive-390.png'});results.screenshots.push('academy-interactive-390.png')}
  await page.locator('.academy-reset').click();ok(await quiz.evaluateAll(nodes=>nodes.every(n=>n.getAttribute('aria-pressed')==='false')),'quiz reset')
  ok(await page.locator('.academy-quiz .academy-feedback').textContent()==='','feedback reset')
  const reveal=page.locator('.academy-exercise details summary');await reveal.focus();await page.keyboard.press('Enter');ok(await page.locator('.academy-exercise details').getAttribute('open')!==null,'keyboard exercise reveal')
  await page.setViewportSize({width:1440,height:960});await overflow(lang+' desktop article '+i)
  if(screenshotDir&&lang==='es'&&i===5){await page.locator('#microlab').scrollIntoViewIfNeeded();await page.screenshot({path:screenshotDir+'/academy-article-1440.png',fullPage:true});results.screenshots.push('academy-article-1440.png')}
  await page.setViewportSize({width:390,height:844})
 }
}
ok(results.errors.length===0,'no uncaught browser errors '+results.errors.join(';'))
ok(external.length===0,'no external runtime traffic '+external.join(';'))
console.log(JSON.stringify(results,null,2))
await browser.close()
