import assert from 'node:assert/strict';
import { access, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { route } from './src/catalog-pages.mjs';

const dist = fileURLToPath(new URL('./dist/', import.meta.url));
const read = name => readFile(path.join(dist, name), 'utf8');
const [projects, stories, home] = await Promise.all([
  read('data/projects.json').then(JSON.parse), read('data/game-stories.json').then(JSON.parse), read('index.html'),
]);
assert.ok(projects.length && new Set(projects.map(p=>p.id)).size === projects.length, 'Expected unique project IDs');
assert.equal((home.match(/<li data-project /g) || []).length, projects.length, 'Index count');
const origin = 'https://iangavilan31-dot.github.io';
const checked = new Set();
async function checkLocal(value, page='/') {
  if (!value || value.startsWith('#') || value.startsWith('mailto:')) return;
  const url = new URL(value, origin + page);
  assert.ok(['https:', 'http:'].includes(url.protocol), `Invalid link ${value}`);
  // Same-domain project sites outside this distribution have their own Pages repositories.
  if (url.origin !== origin || /^https?:/.test(value)) return;
  const target = path.join(dist, decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');
  if (!checked.has(target)) { await access(target); checked.add(target); }
}
async function checkHtml(html, page) {
  for (const match of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) await checkLocal(match[1], page);
  for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${match[1]}"`), `Missing anchor ${match[1]} in ${page}`);
}
await checkHtml(home,'/');
await checkLocal('/.nojekyll');
for (const p of projects) {
  assert.ok(p.id && p.title && p.summary && p.status, 'Missing project identity');
  assert.ok(['Games','Web','Apps','Creative','Research'].includes(p.category), p.id);
  const page = route(p,stories), html = await read(path.join(page,'index.html'));
  assert.ok(home.includes(`href="${page}"`) && html.includes('<h1>'), p.id);
  await checkHtml(html,page);
  for (const key of ['url','downloadUrl','sourceUrl','image','videoPoster','mascot','mascotSheet','video']) await checkLocal(p[key]);
  if (p.reel) {
    assert.ok(p.video && p.videoPoster && p.reel.duration > 0, `Incomplete reel: ${p.id}`);
    let previous=-1;
    for (const chapter of p.reel.chapters) {
      assert.ok(chapter.time>previous && chapter.time>=0 && chapter.time<p.reel.duration && chapter.title && chapter.description,p.id);
      previous=chapter.time;
    }
    const info=await stat(path.join(dist,p.video));
    assert.ok(info.size>0,p.id);
  }
  if (stories[p.id]) {
    const story=stories[p.id];
    assert.ok(story.question && story.practice && story.scope && story.approach && story.reflection, p.id);
    assert.ok(story.steps.length>=2 && story.steps.every(s=>s.title&&s.body) && story.skills.length>=2,p.id);
    assert.ok(html.includes('id="the-build"') && html.includes('id="the-practice"'),p.id);
  }
}
const moon=projects.find(p=>p.id==='moonbite');
assert.ok(moon?.video && !moon.url && !moon.downloadUrl && !moon.sourceUrl, 'Moonbite is a private prototype with a public reel');
console.log(`Verified ${projects.length} project pages, ${Object.keys(stories).length} development guides, and ${checked.size} local destinations and media assets.`);
