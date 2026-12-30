import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {INCLUDE_BIORUTA_TEMPORARY,visibleWebProjects} from '../lib/web-projects.mjs';

test('public showcase includes exactly the three approved projects with localized content and intended links',()=>{
  const projects=visibleWebProjects(true);
  assert.deepEqual(projects.map(p=>p.id),['acs','essencia','bioruta']);
  assert.deepEqual(projects.flatMap(p=>p.links.map(l=>l.href)),['https://acsmultiservicios.com','https://essencianat.com','/demobioruta','/demobioruta-web']);
  for(const p of projects){
    assert.ok(p.name&&p.domain);
    for(const lang of ['es','en']){
      assert.ok(p[lang].category&&p[lang].description&&p[lang].note&&p[lang].status);
      assert.equal(p[lang].features.length,3);
      for(const link of p.links)assert.ok(link[lang]);
    }
  }
  assert.equal(projects[0].links[0].nofollow,true); // public ACS demo is noindex
  assert.ok(projects[2].temporary);
  assert.ok(projects[2].links.every(link=>link.nofollow));
  assert.match(projects[2].es.note,/Datos ficticios/);
  assert.match(projects[2].en.note,/Fictional data/);
});
test('temporary Bioruta card can be retired in isolation without hiding the permanent projects',()=>{
  const retired=visibleWebProjects(false);
  assert.deepEqual(retired.map(p=>p.id),['acs','essencia']);
  assert.ok(retired.every(p=>p.links.every(l=>!l.href.includes('demobioruta'))));
  assert.deepEqual(visibleWebProjects().map(p=>p.id), INCLUDE_BIORUTA_TEMPORARY?['acs','essencia','bioruta']:['acs','essencia']);
});
test('one web gallery lives in the existing lab portal; no private repo or demo sitemap exposure',()=>{
  const lab=readFileSync(new URL('../components/portfolio/laboratory.tsx',import.meta.url),'utf8');
  const gallery=readFileSync(new URL('../components/portfolio/web-gallery.tsx',import.meta.url),'utf8');
  const sitemap=readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
  assert.equal((lab.match(/<WebGallery lang=\{lang\}\/>/g)||[]).length,1);
  assert.ok(lab.includes('id="portal"'));
  assert.ok(gallery.includes('target="_blank"')&&gallery.includes('noopener noreferrer'));
  assert.ok(!sitemap.includes('demobioruta')&&!sitemap.includes('acsmultiservicios')&&!sitemap.includes('essencianat'));
});
