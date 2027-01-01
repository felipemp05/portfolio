const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || "playwright")
import assert from 'node:assert/strict'
import fs from 'node:fs'
const base=process.env.ACADEMY_BASE_URL || 'http://127.0.0.1:41758'
const screenshotDir=process.env.ACADEMY_SCREENSHOT_DIR
const lessons=JSON.parse(fs.readFileSync(new URL('../content/academy-lessons.json',import.meta.url),'utf8'))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})
const pathCategories=['cybersecurity','automation','data','prompts','applied-ai']
const topicCount=j=>lessons.filter(l=>l.category===pathCategories[j]).length
const results={checks:0,errors:[],routes:[],screenshots:[]}
function ok(condition,label){assert.ok(condition,label);results.checks++}
const ctx=await browser.newContext({viewport:{width:1440,height:960},locale:'es-CO',reducedMotion:'reduce'})
const page=await ctx.newPage()
page.on('pageerror',error=>results.errors.push(String(error)))
const external=[]
page.on('request',req=>{if(!req.url().startsWith(base)&&!req.url().startsWith('data:')&&!req.url().startsWith('blob:'))external.push(req.url())})
const routeList=['/','/en','/lab','/en/lab','/lab/blog','/en/lab/blog','/lab/blog/noticias','/en/lab/blog/news',...lessons.flatMap(l=>['/lab/blog/'+l.slug,'/en/lab/blog/'+l.slug])]
for(const route of routeList){
 const response=await ctx.request.get(base+route);ok(response.status()===200,'200 '+route)
 const html=await response.text();ok(html.includes('rel="canonical"'),'canonical '+route);ok(html.includes('https://www.felipemp.dev'+(route==='/'?'':route)),'canonical destination '+route)
 results.routes.push(route)
}
for(const route of ['/demobioruta/index.html','/demobioruta-web/index.html']){
 const response=await ctx.request.get(base+route);ok(response.status()===200,route);ok(response.headers()['x-robots-tag']?.includes('noindex'),route+' noindex');ok(response.headers()['content-security-policy']?.includes("connect-src 'none'"),route+' privacy')
}
const sm=await(await ctx.request.get(base+'/sitemap.xml')).text();ok((sm.match(/<loc>/g)||[]).length===routeList.length,'sitemap exact routes');ok(!sm.includes('demobioruta'),'demos excluded');const contact=await ctx.request.get(base+'/api/contact');ok(contact.status()===200&&typeof (await contact.json()).available==='boolean','contact GET health unchanged')
ok((await ctx.request.get(base+'/lab/blog/not-a-lesson')).status()===404,'unknown ES slug');ok((await ctx.request.get(base+'/en/lab/blog/not-a-lesson')).status()===404,'unknown EN slug')
async function overflow(label){const dim=await page.evaluate(()=>({c:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));ok(dim.s<=dim.c+1,'no horizontal overflow '+label+' '+JSON.stringify(dim))}
// Optional baseline: run the previous verified build on a second local port.
const before=process.env.ACADEMY_BEFORE_URL
if(before){
 await page.setViewportSize({width:390,height:844})
 await page.goto(before+'/lab/blog')
 await page.waitForSelector('.academy-lesson-card')
 results.before={height:await page.evaluate(()=>document.documentElement.scrollHeight),visibleLessons:await page.locator('.academy-lesson-card:visible').count(),visibleNews:await page.locator('.academy-news-card:visible').count()}
 if(screenshotDir)await page.screenshot({path:screenshotDir+'/academy-before-390.png'})
 external.splice(0) // baseline uses its own explicitly selected local server
}
for(const lang of ['es','en']){
 const root=lang==='es'?'/lab':'/en/lab',path=root+'/blog',news=path+(lang==='es'?'/noticias':'/news'),otherRoot=lang==='es'?'/en/lab':'/lab',otherNews=otherRoot+'/blog'+(lang==='es'?'/news':'/noticias')
 for(const w of [320,375,390,768,1440]){
  await page.setViewportSize({width:w,height:w<500?844:960})
  await page.goto(base+root)
  await page.waitForSelector('.tech-section-nav')
  ok(await page.locator('.tech-section-nav a').count()===3,'three sections in lab '+lang)
  ok(await page.locator('.tech-section-nav a[aria-current=page]').getAttribute('href')===root,'lab active '+lang)
  ok(await page.locator('.tech-language').getAttribute('href')===otherRoot,'lab locale')
  ok(await page.locator('.lab-index-lines a').count()===5,'five project entries')
  ok(await page.locator('#it-support').count()===1,'incident desk intact')
  await overflow(lang+' lab '+w)
  if(screenshotDir&&lang==='es'&&w===390){await page.screenshot({path:screenshotDir+'/lab-after-390.png'});results.screenshots.push('lab-after-390.png')}
  await page.locator('.tech-section-nav a').nth(1).click()
  await page.waitForURL('**'+path)
  ok(await page.locator('.tech-section-nav a[aria-current=page]').getAttribute('href')===path,'academy active '+lang)
  ok(await page.locator('.tech-language').getAttribute('href')===otherRoot+'/blog','academy locale')
  ok(await page.locator('.academy-path').count()===5,'five topic paths')
  ok(await page.locator('.academy-path-lesson').count()===lessons.length,'all lesson links in DOM')
  ok(await page.locator('.academy-path-lesson:visible').count()===0,'initially collapsed paths')
  ok(await page.locator('.academy-news-card').count()===0,'no news duplication in academy')
  ok(await page.locator('#boletin').count()===1&&await page.locator('#noticias').count()===1,'legacy anchor retained')
  if(lang==='es'&&w===390){
   results.after={height:await page.evaluate(()=>document.documentElement.scrollHeight),visibleLessons:0,visibleNews:0,topicsAboveFold:await page.locator('.academy-path-heading button').evaluateAll(nodes=>nodes.filter(n=>n.getBoundingClientRect().bottom<=window.innerHeight).length)};ok(results.after.topicsAboveFold===5,'all 5 topics visible on 390px first screen')
   if(screenshotDir){await page.screenshot({path:screenshotDir+'/academy-after-390.png'});results.screenshots.push('academy-after-390.png')}
  }
  await overflow(lang+' academy '+w)
  const targets=await page.locator('.tech-section-nav a,.academy-path-heading button,.tech-language').evaluateAll(nodes=>nodes.every(n=>n.getBoundingClientRect().height>=44))
  ok(targets,'44px min controls')
  const buttons=page.locator('.academy-path-heading button')
  await buttons.nth(0).focus();await page.keyboard.press('Enter')
  ok(await page.locator('.academy-path-lesson:visible').count()===topicCount(0),'keyboard opens all lessons in category')
  ok(await buttons.nth(0).getAttribute('aria-expanded')==='true','first expanded')
  for(let j=1;j<5;j++){
   await buttons.nth(j).click()
   ok(await page.locator('.academy-path-lesson:visible').count()===topicCount(j),'only chosen category shows '+j)
   ok(await buttons.nth(j-1).getAttribute('aria-expanded')==='false','other category closes')
  }
  await buttons.nth(4).click()
  ok(await page.locator('.academy-path-lesson:visible').count()===0,'collapse works')
  if(screenshotDir&&lang==='es'&&w===390){await buttons.nth(0).click();await page.screenshot({path:screenshotDir+'/academy-path-after-390.png',fullPage:true});results.screenshots.push('academy-path-after-390.png');await buttons.nth(0).click()}
  const query=page.locator('input[type=search]')
  const status=page.locator('.academy-search-count[role=status]')
  ok(await status.count()===1,'persistent status exists before search '+lang+' '+w)
  await status.evaluate(el=>{el.dataset.testPersistent='yes'})
  await query.fill(lang==='es'?'prompts':'prompt')
  ok(await status.getAttribute('data-test-persistent')==='yes','same status node after search '+lang+' '+w)
  ok(await status.getAttribute('aria-live')==='polite'&&(await status.textContent()).trim().length>0,'polite populated status '+lang+' '+w)
  ok(await page.locator('.academy-path-lesson:visible').count()>=2,'search across all paths')
  const hit=page.locator('.academy-path-heading button:visible').first()
  await hit.click()
  ok(await hit.getAttribute('aria-expanded')==='false','search group collapses')
  await hit.click()
  ok(await hit.getAttribute('aria-expanded')==='true','search group reopens')
  if(w===390){
   for(const [term,slugs] of [
    ['CI',['automatizacion-ci-regresiones']],
    ['LEFT JOIN',['sql-relaciones-y-calidad']],
    ['MFA',['cuentas-seguras-y-phishing']],
    ['phishing',['cuentas-seguras-y-phishing']],
    ['CSV',['automatizacion-datos-confiables','primeros-datos-tablas-csv']],
    [lang==='es'?'inteligencia artificial':'artificial intelligence',['ia-como-companera-de-depuracion','ia-para-escribir-pruebas-unitarias','ia-revision-contrato-api']],
    ['IA',['ia-como-companera-de-depuracion','ia-para-escribir-pruebas-unitarias','ia-revision-contrato-api']],
    ['AI',['ia-como-companera-de-depuracion','ia-para-escribir-pruebas-unitarias','ia-revision-contrato-api']],
    [lang==='es'?'mediana':'median',['metricas-graficas-y-conclusiones']],
   ]){
    await query.fill(term)
    const visible=await page.locator('.academy-path-lesson:visible a').evaluateAll(links=>links.map(link=>link.getAttribute('href')?.split('/').pop()))
    ok(JSON.stringify(visible)===JSON.stringify(slugs),'localized glossary search '+lang+' '+term)
    ok((await page.locator('.academy-search-count').textContent()).startsWith(String(slugs.length)+' '),'search count '+lang+' '+term)
    await overflow('search '+lang+' '+term)
   }
  }
  await query.fill('xqz-not-a-match')
  ok(await page.locator('.academy-path-lesson:visible').count()===0,'empty search')
  await page.locator('.academy-empty button').focus()
  await page.keyboard.press('Enter')
  ok(await query.evaluate(el=>document.activeElement===el),'empty clear returns keyboard focus '+lang+' '+w)
  await query.fill('xqz-not-a-match')
  await page.locator('.academy-clear-search').focus()
  await page.keyboard.press('Enter')
  ok(await query.evaluate(el=>document.activeElement===el),'toolbar clear returns keyboard focus '+lang+' '+w)
  ok(await status.getAttribute('data-test-persistent')==='yes','status persisted after clear '+lang+' '+w)
  ok(await page.locator('.academy-path-heading button:visible').count()===5,'reset restores all paths')
  ok(await page.locator('.academy-path-lesson:visible').count()===0,'reset restores collapsed default')
  await page.locator('.tech-section-nav a').nth(2).click()
  await page.waitForURL('**'+news)
  ok(await page.locator('.tech-section-nav a[aria-current=page]').getAttribute('href')===news,'news active')
  ok(await page.locator('.tech-language').getAttribute('href')===otherNews,'news locale')
  ok(await page.locator('link[rel=alternate][hreflang='+(lang==='es'?'en':'es')+']').getAttribute('href')==='https://www.felipemp.dev'+otherNews,'news hreflang')
  ok(await page.locator('.academy-news-card').count()===6,'six news on own page')
  ok(await page.locator('.academy-path').count()===0,'no lesson duplication in news')
  ok(await page.locator('.academy-source-link').count()===6,'six original sources')
  ok(await page.locator('.academy-news-details[open]').count()===0,'details collapsed')
  const detail=page.locator('.academy-news-details summary').first()
  await detail.focus();await page.keyboard.press('Enter')
  ok(await page.locator('.academy-news-details[open]').count()===1,'news detail keyboard')
  await page.keyboard.press('Enter')
  ok(await page.locator('.academy-news-details[open]').count()===0,'news detail closes')
  await overflow(lang+' news '+w)
  if(screenshotDir&&lang==='es'&&(w===390||w===1440)){await page.evaluate(()=>{if(document.activeElement instanceof HTMLElement)document.activeElement.blur();window.scrollTo(0,0)});await page.screenshot({path:screenshotDir+'/news-after-'+w+'.png',fullPage:w===1440});results.screenshots.push('news-after-'+w+'.png')}
  await page.locator('.tech-section-nav a').first().click()
  await page.waitForURL('**'+root)
  ok(await page.locator('.tech-section-nav a[aria-current=page]').getAttribute('href')===root,'return to lab')
 }
 await page.setViewportSize({width:390,height:844})
 await page.goto(base+path)
 await page.locator('.tech-language').click()
 await page.waitForURL('**'+otherRoot+'/blog')
 ok(await page.locator('h1').count()===1,'switch locale works')
 await page.goto(base+path+'#noticias')
 // Wait for the localized link after the cross-locale navigation; Next may still be replacing the previous route's lower section.
 await page.locator('.academy-related-link[href='+JSON.stringify(news)+']').waitFor()
 ok(await page.locator('.academy-related-link').getAttribute('href')===news,'localized legacy news link '+lang)
 await page.locator('.academy-related-link[href='+JSON.stringify(news)+']').click()
 await page.waitForURL('**'+news)
 ok(await page.locator('.academy-news-card').count()===6,'legacy news anchor link works')
 await page.locator('.tech-language').click()
 await page.waitForURL('**'+otherNews)
 ok(await page.locator('.academy-news-card').count()===6,'news locale actual navigation')
 await page.goto(base+path)
 await page.locator('.academy-path-heading button').first().click()
 await page.locator('.academy-path-lesson:visible a').first().click()
 await page.waitForURL('**'+path+'/'+lessons[0].slug)
 ok(await page.locator('#microlab').count()===1,'lesson entry via topic path')
 const correct=[1,2,0,1,2,0,1,2,0,1,1,0,1,1,2,1,2]
 for(let i=0;i<lessons.length;i++){
  const l=lessons[i],route=path+'/'+l.slug
  await page.goto(base+route);await page.waitForSelector('#microlab')
  ok(await page.locator('h1').count()===1,'one h1 '+l.slug)
  ok((await page.locator('h1').textContent())===l.title[lang],'localized title')
  ok(await page.locator('.academy-reading-section').count()>=7,'reading sections')
  ok(await page.locator('.academy-sources a').count()===l.sources.length,'source count')
  ok(await page.locator('.academy-sources a').evaluateAll(nodes=>nodes.every(n=>n.rel.includes('noopener')&&n.target==='_blank')),'safe source links')
  ok(await page.locator('.tech-language').getAttribute('href')===otherRoot+'/blog/'+l.slug,'translated counterpart')
  ok(await page.locator('.tech-section-nav a[aria-current=location]').getAttribute('href')===path,'academy article active')
  ok(await page.locator('.academy-toc-details[open]').count()===0,'article contents compact')
  await page.locator('.academy-toc-details summary').focus();await page.keyboard.press('Enter');ok(await page.locator('.academy-toc-details[open]').count()===1,'toc keyboard opens');await page.keyboard.press('Enter');ok(await page.locator('.academy-toc-details[open]').count()===0,'toc closes')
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
  if(i>=8&&i<10){await lab.locator('.academy-inline-buttons button').nth(0).click();await lab.locator('.academy-action').click();ok((await lab.locator('.academy-preview').textContent()).includes(i===8?'2/3':'4/5'),'bad fix catches test');await lab.locator('.academy-inline-buttons button').nth(1).click();await lab.locator('.academy-action').click();ok((await lab.locator('.academy-preview').textContent()).includes(i===8?'3/3':'5/5'),'right fix passes')}
  if(i>=10){const picks=[[1,0,2],[0,1,2],[1,2,0],[0,1,2],[1,2,0],[1,2,0],[2,0,1]][i-10],cases=lab.locator('fieldset');ok(await cases.count()===3,'three technical cases');ok(await lab.locator('.academy-action').isDisabled(),'incomplete technical run blocked');for(let j=0;j<3;j++){const radio=cases.nth(j).locator('input').nth((picks[j]+1)%3);await radio.check();ok(await radio.isChecked(),'selected wrong fixture');}await lab.locator('.academy-action').click();ok((await lab.locator('[role=status]').textContent()).includes('0/3'),'wrong technical case feedback '+l.slug);for(let j=0;j<3;j++){const radio=cases.nth(j).locator('input').nth(picks[j]);await radio.check();ok(await radio.isChecked(),'selected correct fixture');}await lab.locator('.academy-action').click();ok((await lab.locator('[role=status]').textContent()).includes('3/3'),'correct technical case feedback '+l.slug);await page.setViewportSize({width:320,height:844});await overflow(lang+' applied technical 320');await page.setViewportSize({width:390,height:844});}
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
