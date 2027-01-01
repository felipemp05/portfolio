import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright')
const base=process.env.ACADEMY_BASE_URL||'http://127.0.0.1:41764'
const captures=process.env.ACADEMY_SCREENSHOT_DIR
if(captures)mkdirSync(captures,{recursive:true})
const modules={
 'sql-relaciones-y-calidad':{picks:[1,2,0],quiz:1},
 'automatizacion-ci-regresiones':{picks:[2,0,1],quiz:2},
}
let checks=0
const ok=(condition,message)=>{assert.ok(condition,message);checks++}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox','--disable-dev-shm-usage']})
try {
 for(const lang of ['es','en'])for(const width of [320,390,768,1440]){
  const root=lang==='es'?'/lab/blog':'/en/lab/blog'
  const other=lang==='es'?'/en/lab/blog':'/lab/blog'
  const page=await browser.newPage({viewport:{width,height:844},isMobile:width<500,hasTouch:width<500,reducedMotion:'reduce'})
  const errors=[],external=[]
  page.on('pageerror',error=>errors.push(String(error)))
  page.on('request',request=>{if(!request.url().startsWith(base)&&!request.url().startsWith('data:')&&!request.url().startsWith('blob:'))external.push(request.url())})
  for(const [slug,{picks,quiz}] of Object.entries(modules)){
   ok((await page.goto(base+root+'/'+slug)).status()===200,slug)
   ok(await page.locator('.tech-language').getAttribute('href')===other+'/'+slug,'localized route')
   const lab=page.locator('.academy-technical-lab'),cases=lab.locator('fieldset'),button=lab.locator('.academy-action')
   ok(await cases.count()===3,'three cases')
   ok(await button.isDisabled(),'initially blocked')
   for(let i=0;i<3;i++){
    const radio=cases.nth(i).locator('input').nth((picks[i]+1)%3)
    await radio.check()
    ok(await radio.isChecked(),'wrong selection')
   }
   await button.click()
   ok((await lab.locator('[role=status]').textContent()).includes('0/3'),'wrong feedback')
   for(let i=0;i<3;i++){
    const radio=cases.nth(i).locator('input').nth(picks[i])
    await radio.check()
    ok(await radio.isChecked(),'right selection')
   }
   await button.click()
   ok((await lab.locator('[role=status]').textContent()).includes('3/3'),'correct feedback')
   const option=page.locator('.academy-quiz-choices button').nth(quiz)
   await option.focus()
   await page.keyboard.press('Enter')
   ok((await page.locator('.academy-quiz .academy-feedback').textContent()).includes(lang==='es'?'¡Bien hecho!':'Well done!'),'quiz feedback')
   ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'no horizontal overflow')
   if(captures&&lang==='es'&&width===390)await lab.screenshot({path:captures+'/'+slug+'-390.png'})
   await page.locator('.academy-reset').click()
   ok(await button.isDisabled(),'reset blocked')
   ok(await lab.locator('input:checked').count()===0,'reset choices')
  }
  ok(errors.length===0,'no page errors '+errors.join(';'))
  ok(external.length===0,'no external runtime traffic '+external.join(';'))
  await page.close()
 }
 console.log(JSON.stringify({checks,errors:0}))
} finally {
 await browser.close()
}
