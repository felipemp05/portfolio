import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {CASES,CASE_IDS,PRIORITIES} from '../lib/incident-lab.mjs';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');


const base=process.env.PORTFOLIO_QA_URL||'http://127.0.0.1:41739';
const out=process.env.QA_ARTIFACT_DIR;
if(out)mkdirSync(out,{recursive:true});
(async()=>{
 const exe=process.env.CHROMIUM_EXECUTABLE;
 const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-background-networking']});
 let checks=0;
 const check=(a,b,m)=>{assert.equal(a,b,m);checks++};
 try {
   for(const [w,h] of [[320,740],[390,844],[768,1000],[1440,950]]) {
    const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:w<=390,hasTouch:w<=390});
    const page=await ctx.newPage(); const errors=[]; const external=[];
    page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))external.push(r.url())});
    for(const url of ['/','/en','/lab','/en/lab']){
      const res=await page.goto(base+url);check(res.status(),200,'route');await page.locator('h1').waitFor();await page.evaluate(()=>document.fonts.ready);
      check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'overflow '+url+' '+w);
      check(await page.locator('h1').count(),1,'one heading');
      if(url.endsWith('/lab')){
       check(await page.locator('#it-support').count(),1,'lab module');
       check(await page.locator('a.lab-btn[href="#it-support"]').count(),1,'entry');
       check(await page.locator('a.lab-skip').count(),1,'skip link');
      }else check(await page.locator('a.pf-case-lab-link').count(),1,'professional entry');
      check(await page.evaluate(()=>document.fonts.check('400 16px Inter')),true,'font ready');
    }
    for(const lang of ['es','en']) {
     const route=lang==='es'?'/lab':'/en/lab';
     await page.goto(base+route);
     await page.keyboard.press('Tab');
     check(await page.evaluate(()=>document.activeElement.classList.contains('lab-skip')),true,'skip is first');
     await page.keyboard.press('Enter');
     check(await page.evaluate(()=>document.activeElement.id),'lab-content','skip focus');
     await page.locator('a.lab-btn[href="#it-support"]').click();
     if(out&&lang==='es'&&w===1440){await page.locator('#it-support').screenshot({path:out+'/simulador-ti-es-desktop.png'});}
     for(const [idx,id] of CASE_IDS.entries()){
       const c=CASES[id], copy=c[lang], desk=page.locator('#it-support');
       await desk.locator('.it-case').nth(idx).click();
       await desk.locator('.it-reset').click();
       check(await desk.locator('.it-case').nth(idx).getAttribute('aria-pressed'),'true','selected case');
       const wrong=PRIORITIES.find(p=>p!==c.priority);
       await desk.locator('.it-choice').filter({hasText:wrong}).click();
       check(await desk.locator('.it-feedback p').isVisible(),true,'wrong priority feedback');
       await desk.locator('.it-choice').filter({hasText:c.priority}).click();
       await desk.locator('.it-log-button').first().waitFor();
       await page.waitForFunction(()=>document.activeElement.id==='it-phase-heading');
       check(await desk.locator('.it-primary').isEnabled(),false,'gate no evidence');
       const optional=copy.evidence.find(x=>!c.required.includes(x.id));
       const locateEvidence=(id)=>desk.locator('.it-log-button').filter({hasText:copy.evidence.find(x=>x.id===id).label});
       await locateEvidence(optional.id).click();await locateEvidence(c.required[0]).click();
       check(await desk.locator('.it-primary').isEnabled(),false,'gate missing key');
       await locateEvidence(c.required[1]).click();
       check(await desk.locator('.it-primary').isEnabled(),true,'gate key evidence');
       await desk.locator('.it-primary').click();
       if(out&&lang==='es'&&w===390&&idx===0)await desk.locator('.it-workspace').screenshot({path:out+'/simulador-ti-es-mobile.png'});
       check(await page.evaluate(()=>Array.from(document.querySelectorAll('#it-support button:not([disabled])')).every(b=>b.getBoundingClientRect().height>=44)),true,'comfortable targets '+w);
       await desk.locator('.it-choice').filter({hasText:copy.actions.find(x=>x.id!==c.correctAction).label}).click();
       check(await desk.locator('.it-feedback p').isVisible(),true,'wrong decision');
       await desk.locator('.it-choice').filter({hasText:copy.actions.find(x=>x.id===c.correctAction).label}).click();
       await desk.locator('.it-choice').filter({hasText:copy.verify.find(x=>x.id!==c.correctVerify).label}).click();
       check(await desk.locator('.it-feedback p').isVisible(),true,'wrong follow-up');
       await desk.locator('.it-choice').filter({hasText:copy.verify.find(x=>x.id===c.correctVerify).label}).click();
       check(await desk.locator('.it-outcome.'+c.outcome).isVisible(),true,'truthful outcome');
       check(await desk.locator('.it-handoff p').textContent(),copy.handoff,'handoff');
       check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'result overflow');
       if(out&&lang==='en'&&w===1440&&idx===2)await desk.locator('.it-workspace').screenshot({path:out+'/simulador-ti-en-handoff.png'});
     }
    }
    check(errors.length,0,'browser JS errors '+errors.join(';'));
    check(external.length,0,'external requests '+external.join(';'));
    console.log('PASS browser',w+'x'+h,'both locales, 3 cases each, current portfolio and keyboard');
    await ctx.close();
   }
   console.log(checks+' exact browser checks passed');
 } finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
