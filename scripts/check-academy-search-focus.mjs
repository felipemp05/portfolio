const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const base=process.env.ACADEMY_BASE_URL || "http://127.0.0.1:41758";
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined,args:['--no-sandbox','--disable-dev-shm-usage']});let n=0;
const ok=(c,m)=>{assert.ok(c,m);n++};
for(const lang of ['es','en']) for(const w of [320,390]){
 const p=await b.newPage({viewport:{width:w,height:844},hasTouch:true,isMobile:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const path=(lang==='es'?'/lab':'/en/lab')+'/blog';
 await p.goto(base+path);
 const q=p.locator('input[type=search]'),st=p.locator('.academy-search-count[role=status]');
 ok(await st.count()===1,'status mounted'); await st.evaluate(e=>e.dataset.original='1');
 for(const [qtext,count] of [['MFA',1],['phishing',1],['CSV',2],[lang==='es'?'inteligencia artificial':'artificial intelligence',2],['IA',2],['AI',2]]){
  await q.fill(qtext);
  ok(await p.locator('.academy-path-lesson:visible').count()===count,qtext);
  ok((await st.textContent()).startsWith(count+' '),'count');
  ok(await st.getAttribute('data-original')==='1','same status');
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'overflow');
 }
 for(const selector of ['.academy-empty button','.academy-clear-search']){
  await q.fill('xqz-not-a-match'); ok(await p.locator('.academy-path-lesson:visible').count()===0,'no match');
  await p.locator(selector).focus();await p.keyboard.press('Enter');
  ok(await q.evaluate(e=>e===document.activeElement),'focus returned');
  ok(await p.locator('.academy-path-heading button:visible').count()===5,'restored');
  ok(await st.getAttribute('data-original')==='1','mounted after clear');
 }
 ok(await st.getAttribute('aria-live')==='polite','polite');ok(errors.length===0,'no page errors');
 console.log(lang,w,'passed');await p.close();
}
console.log(JSON.stringify({checks:n,errors:0}));await b.close();
