import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {visibleWebProjects} from '../lib/web-projects.mjs';
const projects=visibleWebProjects();
const hasBioruta=projects.some(project=>project.id==='bioruta');
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.PORTFOLIO_QA_URL||'http://127.0.0.1:41746';
const out=process.env.QA_ARTIFACT_DIR;
if(out)mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-background-networking']});
let checks=0;
function ok(value,expected,message){assert.equal(value,expected,message);checks++}
try{
 for(const [width,height] of [[320,740],[390,844],[768,1000],[1440,950]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:width<=390,hasTouch:width<=390});
  const p=await ctx.newPage();const errors=[];const external=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))external.push(r.url())});
  for(const lang of ['es','en']){
   const url=lang==='es'?'/lab':'/en/lab';
   const resp=await p.goto(base+url);ok(resp.status(),200,url);
   await p.locator('#portal .lab-web-card').first().waitFor();
   await p.evaluate(()=>document.fonts.ready);
   ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'no overflow '+width+' '+lang);
   ok(await p.locator('#portal').count(),1,'single web project module');
   ok(await p.locator('#portal .lab-web-card').count(),projects.length,'project cards');
   ok(await p.locator('#portal .lab-web-card h4').allTextContents().then(x=>x.join('|')),projects.map(project=>project.name).join('|'),'project names');
   ok(await p.locator('#portal .lab-web-links a').count(),projects.flatMap(project=>project.links).length,'all links');
   ok(await p.locator('#portal .lab-web-links a').evaluateAll(ls=>ls.map(a=>a.getAttribute('href')).join('|')),projects.flatMap(project=>project.links.map(link=>link.href)).join('|'),'exact URLs');
   ok(await p.locator('#portal .lab-web-links a').evaluateAll(ls=>ls.every(a=>a.target==='_blank'&&a.rel.includes('noopener')&&a.rel.includes('noreferrer')&&a.getBoundingClientRect().height>=44)),true,'safe large controls');
   if(hasBioruta){
   ok(await p.locator('.lab-web-bioruta .lab-web-badge').textContent(),lang==='es'?'Demo temporal':'Temporary demo','temp label');
   ok(await p.locator('.lab-web-bioruta a').evaluateAll(ls=>ls.every(a=>a.rel.includes('nofollow'))),true,'temporary link nofollow');
   ok(await p.locator('.lab-web-bioruta .lab-web-note').textContent().then(s=>s.includes(lang==='es'?'Datos ficticios':'Fictional data')),true,'demo clearly fictional');
   }
   ok(await p.locator('.lab-web-acs a').getAttribute('rel'),'noopener noreferrer nofollow','ACS nofollow');
   ok(await p.locator('#it-support .it-case').count(),3,'IT simulator preserved');
   ok(await p.locator('#pc-health').count(),1,'monitor preserved');
   ok(await p.locator('#assistant').count(),1,'assistant preserved');
   // Existing independent request exercise is still interactive.
   const ticket=p.locator('#portal .lab-ticket').first();await ticket.locator('button').click();
   ok(await ticket.locator('.lab-ticket-status').textContent(),lang==='es'?'En revisión':'In review','workflow transition');
   await ticket.locator('button').click();
   ok(await ticket.locator('.lab-ticket-status').textContent(),lang==='es'?'Resuelta':'Resolved','workflow completion');
   if(out&&lang==='es'&&width===1440)await p.locator('#portal .lab-web-gallery').screenshot({path:out+'/portfolio-web-gallery-desktop.png'});
   if(out&&lang==='es'&&width===390)await p.locator('#portal .lab-web-gallery').screenshot({path:out+'/portfolio-web-gallery-mobile.png'});
   if(hasBioruta&&width===1440&&lang==='es'){
    const popupPromise=ctx.waitForEvent('page');
    await p.locator('.lab-web-bioruta a').first().click();
    const popup=await popupPromise;
    await popup.waitForLoadState();
    ok(popup.url(),base+'/demobioruta/index.html','mobile demo real popup');
    await popup.close();
    const webPromise=ctx.waitForEvent('page');
    await p.locator('.lab-web-bioruta a').last().click();
    const webPopup=await webPromise;await webPopup.waitForLoadState();
    ok(webPopup.url(),base+'/demobioruta-web/index.html','web demo real popup');
    await webPopup.close();
   }
   const pro=await p.goto(base+(lang==='es'?'/':'/en'));
   ok(pro.status(),200,'professional profile unchanged');
   ok(await p.locator('h1').count(),1,'profile h1');
   ok(await p.locator('.lab-web-gallery').count(),0,'gallery lab only');
  }
  ok(errors.length,0,'no JS errors: '+errors.join(';'));
  ok(external.length,0,'no unexpected external network calls: '+external.join(';'));
  console.log('PASS '+width+'x'+height+' both locales, project links, lab workflow, professional routes');
  await ctx.close();
 }
 console.log(checks+' browser checks passed');
}finally{await browser.close()}
