import {readFileSync,writeFileSync} from 'node:fs';
const lessons=JSON.parse(readFileSync(new URL('../content/academy-lessons.json',import.meta.url),'utf8'));
const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const seen=new Set();
for(const lesson of lessons){
 if(!slugPattern.test(lesson.slug)||seen.has(lesson.slug))throw new Error('Invalid or duplicate lesson slug');
 seen.add(lesson.slug);
}
const pairs=[['/','/en'],['/lab','/en/lab'],['/lab/blog','/en/lab/blog'],['/lab/blog/noticias','/en/lab/blog/news'],...lessons.map(lesson=>['/lab/blog/'+lesson.slug,'/en/lab/blog/'+lesson.slug])];
const site='https://www.felipemp.dev';
const entry=(url,es,en)=>`  <url>
    <loc>${site+url}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${site+es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${site+en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${site+es}"/>
  </url>`;
const body=pairs.flatMap(([es,en])=>[entry(es,es,en),entry(en,es,en)]).join('\n');
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+body+'\n</urlset>\n';
writeFileSync(new URL('../public/sitemap.xml',import.meta.url),xml,'utf8');
console.log(pairs.length*2+' canonical, bilingual routes generated');
