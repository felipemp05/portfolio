import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(p)=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('canonical sitemap includes both locales for portfolio and academy, not temporary demos',()=>{
 const sitemap=read('public/sitemap.xml');
 const lessons=JSON.parse(read('content/academy-lessons.json'));
 const base='https://www.felipemp.dev';
 const expected=['/','/en','/lab','/en/lab','/lab/blog','/en/lab/blog','/lab/blog/noticias','/en/lab/blog/news',...lessons.flatMap(l=>['/lab/blog/'+l.slug,'/en/lab/blog/'+l.slug])].map(url=>base+url);
 assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),expected);
 assert.equal((sitemap.match(/hreflang="es"/g)||[]).length,expected.length);
 assert.equal((sitemap.match(/hreflang="en"/g)||[]).length,expected.length);
 assert.equal((sitemap.match(/hreflang="x-default"/g)||[]).length,expected.length);
 assert.ok(read('public/robots.txt').includes('Sitemap: https://www.felipemp.dev/sitemap.xml'));
 assert.ok(!sitemap.includes('demobioruta'));
 assert.ok(!read('public/robots.txt').includes('demobioruta')); // the demo noindex response must be crawlable
});
test('both localized labs expose the simulator, with an accessible entry and a direct professional link',()=>{
 for (const path of ['app/(es)/lab/page.tsx','app/(en)/en/lab/page.tsx','app/(es)/page.tsx','app/(en)/en/page.tsx']) {
  const src=read(path);
  assert.ok(src.includes('openGraph:{type:"website",siteName:"Felipe Muñoz",title,description'));
  assert.ok(src.includes('twitter:{card:"summary",title,description'));
  assert.ok(src.includes('"x-default":'));
 }
 const lab=read('components/portfolio/laboratory.tsx'), desk=read('components/portfolio/incident-desk.tsx');
 assert.ok(lab.includes('href="#it-support"'));
 assert.ok(lab.includes('<IncidentDesk lang={lang}/>'));
 assert.ok(lab.includes('className="lab-skip"'));
 assert.ok(desk.includes('id="it-support"'));
 assert.ok(desk.includes('aria-live="polite"'));
 assert.ok(desk.includes('aria-current={index===activeIndex?"step":undefined}'));
 assert.ok(read('components/portfolio/professional.tsx').includes('href={labHref+"#it-support"}'));
});
test('WOFF2 font assets have their original TTF fallbacks, proper signature and smaller payload',()=>{
 const css=read('app/globals.css');
 for(const font of ['Inter_400Regular','Inter_700Bold','Lora_400Regular','Lora_700Bold','DMMono_400Regular']){
  const woff=readFileSync(new URL('../public/fonts/'+font+'.woff2',import.meta.url));
  const ttf=readFileSync(new URL('../public/fonts/'+font+'.ttf',import.meta.url));
  assert.equal(woff.subarray(0,4).toString(),'wOF2');
  assert.ok(woff.length<ttf.length);
  assert.ok(css.includes(font+'.woff2'));
  assert.ok(css.includes(font+'.ttf'));
 }
});
