const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const h = value => String(value ?? '').replace(/[&<>"']/g, char => escapeMap[char]);
const absolute = value => String(value || '').replace(/^\.\//, '/');
const root = 'https://iangavilan31-dot.github.io';
const profile = 'https://github.com/iangavilan31-dot';
const email = 'iangavilan31@gmail.com';
const musicUrl = 'https://www.youtube.com/watch?v=issbFnuFc2g';
const sectionNames = { Games: 'Game', Web: 'Website', Apps: 'Application', Creative: 'Creative work', Research: 'Research' };
export const route = (project, stories) => `/${stories[project.id] ? 'making' : 'work'}/${project.id}/`;
const label = text => `<p class="label">${h(text)}</p>`;
const tag = text => `<li>${h(text)}</li>`;
const link = (url, text, css = '') => `<a href="${h(absolute(url))}" class="${css}">${h(text)}</a>`;
const opening = (title, description, path, image, home=false) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(title)}</title><meta name="description" content="${h(description)}"><meta name="theme-color" content="#142b49">
<link rel="canonical" href="${root}${path}"><meta property="og:title" content="${h(title)}"><meta property="og:description" content="${h(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${root}${path}"><meta property="og:image" content="${h(new URL(absolute(image || '/assets/sketchbook/shore.jpg'),root).href)}">
<link rel="icon" href="/assets/portfolio-mark.svg" type="image/svg+xml"><link rel="preload" as="font" type="font/ttf" href="/assets/fonts/patrick-hand.ttf" crossorigin><link rel="preload" as="font" type="font/woff2" href="/assets/fonts/nunito-latin.woff2" crossorigin>
${home?'<link rel="preload" as="image" href="/assets/sketchbook/shore.jpg">':''}
<noscript><style>.chapters{display:none!important}</style></noscript><link rel="stylesheet" href="/assets/portfolio.css"><script defer src="/assets/portfolio.js"></script>
</head><body id="top"><a class="skip" href="#main">Skip to content</a>`;
const header = count => `<header class="mast wrap"><a class="identity" href="/">Ian Gavilan</a><nav aria-label="Main navigation"><a href="/#work">Sketchbook</a><a href="/#archive">Projects <small>(${count})</small></a><a href="mailto:${email}">Email</a></nav></header>`;
const footer = () => `<footer class="footer" id="contact"><div class="wrap footer-in"><div><h2>Ian Gavilan</h2><a href="mailto:${email}">${email}</a> <button class="copy" id="copy-email" type="button" hidden>Copy</button><span id="copy-status" role="status"></span></div><div class="foot-links"><a href="${profile}">GitHub</a><a href="/#work">Sketchbook</a><button type="button" class="motion" hidden>Reduce motion</button></div></div></footer></body></html>`;

const pages = [
  {id:'inside-cover', title:'Inside cover'},
  {id:'note-moonbite', title:'Planting on a round moon'},
  {id:'note-lab', title:'Lighting the lab'},
  {id:'note-viola', title:'A note from Blue Hour Duo'},
];
function turnLink(page, direction, text) {
  return `<a class="turn ${direction}" href="#${page.id}">${text}</a>`;
}
function spread(position, inner) {
  const page=pages[position];
  const prev=pages[position-1], next=pages[position+1];
  return `<article class="spread spread-${position}" id="${page.id}" aria-labelledby="title-${page.id}" data-spread>
    <div class="spread-body">${inner}</div>
    <nav class="page-foot" aria-label="${h(page.title)} page navigation"><span>${prev ? turnLink(prev,'previous','Previous page') : '<a href="#archive">Project index</a>'}</span><span class="folio">Page ${position+1} of ${pages.length}</span><span>${next ? turnLink(next,'next','Next page') : '<a class="turn next" href="#archive">Project index</a>'}</span></nav></article>`;
}
function insideCover() {
  return spread(0,`<div class="photographs" id="about">
    <figure class="shore-print"><img src="/assets/sketchbook/shore.jpg" width="1206" height="1107" alt="Ian at the water’s edge" fetchpriority="high"><figcaption>At the beach</figcaption></figure>
    <a class="stage-print" href="#note-viola" aria-label="Open the Blue Hour Duo notebook page"><img src="/assets/sketchbook/blue-hour.jpg" width="1600" height="900" alt="Ian playing viola with a pianist on stage"><span>Blue Hour Duo</span></a>
    </div><div class="cover-copy"><h1 id="title-inside-cover" tabindex="-1">Ian’s<br><span>sketchbook</span></h1>
    <p>I’m Ian Gavilan. I play viola and make games and websites.</p>
    <div class="contents"><h2>In these pages</h2><ol>${pages.slice(1).map((p,i)=>`<li><a href="#${p.id}"><span>${h(p.title)}</span><span class="leader" aria-hidden="true"></span><span class="page-num" aria-label="page ${i+2}">${i+2}</span></a></li>`).join('')}</ol></div>
    </div>`);
}
function moonPage(p) {
  return spread(1,`<div class="study-visual"><figure class="film-print"><video id="notebook-moon-reel" controls playsinline muted preload="none" poster="${h(absolute(p.videoPoster))}" aria-label="Moonbite gameplay"><source src="${h(absolute(p.video))}" type="video/mp4"></video><figcaption>Moonbite · gameplay</figcaption></figure>
  <div class="chapters" role="group" aria-label="Moonbite footage">${p.reel.chapters.map(c=>`<button type="button" data-moon-time="${c.time}">${h(c.title)}</button>`).join('')}</div></div>
  <div class="note-copy"><div class="section-sub">Moonbite</div><h2 id="title-note-moonbite" tabindex="-1">${pages[1].title}</h2><p>On a flat map, every plant points up. On this moon, “up” changes as you walk. The gardener, the soil and each new sprout follow the curve together.</p><p>Watch the watering can. The soil darkens when the water lands, and the plant keeps that moisture when you walk around to the far side.</p><a class="text-link" href="/making/moonbite/">Moonbite build notes</a></div>`);
}
function labPage(p) {
  const c=p.comparison;
  return spread(2,`<div class="study-visual"><figure class="lab-print"><div class="comparison-stage" style="--position:50%"><img src="${h(absolute(c.after))}" alt="Impossible Lab atrium with revised lighting" loading="lazy"><img class="earlier" src="${h(absolute(c.before))}" alt="The same atrium before the lighting pass" loading="lazy"><span class="divider" aria-hidden="true"></span><input class="comparison-range" type="range" min="0" max="100" value="50" aria-label="Compare the two lighting passes"></div><figcaption><span>Earlier lighting</span><span>Revised lighting</span></figcaption></figure><p class="caption instruction">Drag across the room to compare the two captures.</p></div>
  <div class="note-copy"><div class="section-sub">Impossible Lab</div><h2 id="title-note-lab" tabindex="-1">${pages[2].title}</h2><p>These are two captures from the same spot in the atrium. Look at the edges of the machinery. In the second pass, the corners are rounder and a cool light catches the metal.</p><p>The reactor rings still turn. You can see them in motion in the game.</p><div class="note-links"><a class="text-link" href="${h(absolute(p.url))}">Enter the lab</a><a class="text-link" href="/making/impossible-lab/">Build notes</a></div></div>`);
}
function violaPage() {
  return spread(3,`<div class="study-visual"><figure class="film-print"><video id="viola-excerpt" controls playsinline preload="none" poster="/assets/sketchbook/blue-hour.jpg" aria-label="Two seconds of Blue Hour Duo with viola and piano"><source src="/assets/sketchbook/blue-hour-excerpt.mp4" type="video/mp4"></video><figcaption>Kenji Bunch · Blue Hour Duo</figcaption></figure></div>
  <div class="note-copy" id="music"><h2 id="title-note-viola" tabindex="-1">A note from<br>Blue Hour Duo</h2><p>I took two seconds from my recording with piano and tracked two frequencies as the note moved. Both traces rise and fall about five or six times a second.</p>
  <figure class="pitch-paper"><div class="trace"><img src="/assets/sketchbook/vibrato-trace.svg" width="500" height="100" alt="Two frequencies rise and fall together relative to their local medians"><span class="time-cursor" hidden></span></div><figcaption><span>25.30 s</span><span>26.55 s</span></figcaption></figure><p class="caption trace-key">The solid line follows 1,978 Hz and the dashed line follows 2,641 Hz. Both come from the combined viola and piano recording.</p>
  <div class="note-links"><a class="text-link" href="https://iangavilan31-dot.github.io/inside-the-performance/">Open the listening study</a><a class="text-link" href="${musicUrl}">Full performance</a></div></div>`);
}
function notebook(projects) {
  return `<section class="notebook wrap" id="work" aria-label="Ian’s sketchbook">${insideCover()}${moonPage(projects.find(p=>p.id==='moonbite'))}${labPage(projects.find(p=>p.id==='impossible-lab'))}${violaPage()}</section>`;
}
function archiveSection(projects,stories) {
  const categories = ['Games','Web','Apps','Creative','Research'];
  const rows = [...projects].sort((a,b)=>a.title.localeCompare(b.title,'en')).map(p=>{
    const available = Boolean(p.url && !/\.(zip|dmg|exe|mp4)(?:$|[?#])/i.test(p.url) && ['Live demo','Archived demo'].includes(p.status));
    return `<li data-project data-id="${h(p.id)}" data-category="${h(p.category)}" data-live="${available}" data-search="${h([p.title,p.id,p.category,p.status,...p.tags,p.summary].join(' ').toLowerCase())}"><a class="index-row" href="${route(p,stories)}">${p.image ? `<img class="row-thumb" src="${h(absolute(p.videoPoster || p.image))}" alt="" width="84" height="52" loading="lazy">` : '<span class="no-thumb" aria-hidden="true"></span>'}<span class="row-name">${h(p.title)}</span><span class="row-category">${h(sectionNames[p.category])}</span><span class="row-status">${h(p.status)}</span></a></li>`;
  }).join('');
  return `<section class="archive" id="archive"><div class="wrap archive-inner"><div class="section-head"><h2>Project index</h2><span class="total-label">${projects.length} projects</span></div>
  <div class="index-tools" hidden><div class="filters" role="group" aria-label="Project category">${['All',...categories].map((x,i)=>`<button type="button" aria-pressed="${i===0}" data-filter="${x}">${x}</button>`).join('')}</div><label class="search"><span class="magnifier" aria-hidden="true"></span><input type="search" id="search" aria-label="Search projects" placeholder="Find a project"><kbd>/</kbd></label></div>
  <div class="archive-meta" hidden><span id="result-count" role="status"></span><label><input type="checkbox" id="live-only"> Live demos only</label></div>
  <ul class="index-list">${rows}</ul><p id="no-results" hidden>No projects match this search. <button class="under" id="reset">Clear filters</button></p>
  <div class="more"><button class="button outline" id="show-more" type="button" hidden>Show more projects</button></div></div></section>`;
}
export function homePage(projects,stories) {
  return opening('Ian Gavilan’s sketchbook','Photos, gameplay and notes from Ian Gavilan’s games, websites and viola practice.','/','/assets/sketchbook/shore.jpg',true) + header(projects.length) + '<main id="main">' + notebook(projects) + archiveSection(projects,stories) + '</main>' + footer();
}
function actions(p,story) {
  const download = /\.(zip|dmg|exe)(?:[?#]|$)/i.test(p.url || '');
  const film = /\.mp4(?:[?#]|$)/i.test(p.url || '');
  const result=[];
  if(p.url) result.push(link(p.url,download?'Download prototype':film?'Watch film':p.category==='Games'?'Play game':'Open project','button ink'));
  if(p.video) result.push(link('#reel','Watch gameplay',result.length?'button outline':'button ink'));
  if(p.downloadUrl && p.downloadUrl!==p.url) result.push(link(p.downloadUrl,'Download','button outline'));
  if(p.sourceUrl) result.push(link(p.sourceUrl,['leah-gavilan','gavika'].includes(p.id)?'Related source edition':'View source',result.length?'button outline':'button ink'));
  if(story) result.push(link('#the-build','Build notes','under'));
  return result.length ? `<div class="actions">${result.join('')}</div>` : '';
}
function projectMedia(p) {
  if(p.video){
    const chapters=p.reel?.chapters || [];
    return `<figure class="case-media" id="reel"><video id="game-reel" controls playsinline muted preload="none" poster="${h(absolute(p.videoPoster||p.image))}" aria-label="${h(p.title)} gameplay"><source src="${h(absolute(p.video))}" type="video/mp4"></video>
    <figcaption>${label('Gameplay')}${chapters.length ? `<div class="chapters" aria-label="Gameplay chapters">${chapters.map(c=>`<button type="button" data-time="${c.time}" title="${h(c.description)}"><span>0:${String(Math.floor(c.time)).padStart(2,'0')}</span> ${h(c.title)}</button>`).join('')}</div><details><summary>Reel description</summary>${chapters.map(c=>`<p><b>${h(c.title)}.</b> ${h(c.description)}</p>`).join('')}</details>`:''}</figcaption></figure>`;
  }
  return p.image ? `<figure class="case-media still"><img src="${h(absolute(p.image))}" alt="${h(p.title)} project screenshot" fetchpriority="high"><figcaption>${h(p.title)} · Project view</figcaption></figure>` : '';
}
function comparison(p) {
  const c=p.comparison;
  if(!c) return '';
  return `<section class="case-block"><div><h2>Lighting comparison</h2></div><div><div class="comparison-stage" style="--position:50%"><img src="${absolute(c.after)}" alt="${h(c.afterLabel)}" loading="lazy"><img class="earlier" src="${absolute(c.before)}" alt="${h(c.beforeLabel)}" loading="lazy"><span class="divider" aria-hidden="true"></span><input type="range" min="0" max="100" value="50" class="comparison-range" aria-label="Compare earlier and current lighting"></div><div class="compare-label"><span>${h(c.beforeLabel)}</span><span>${h(c.afterLabel)}</span></div><p>${h(c.caption)}</p></div></section>`;
}
function notes(p,story) {
  const blocks=[];
  const block=(id,title,content)=>`<section class="case-block" id="${id}"><div><h2>${title}</h2></div><div>${content}</div></section>`;
  if(story){
    blocks.push(block('the-question','Starting point',`<h3>${h(story.question)}</h3><p>${h(story.approach)}</p>`),
      block('the-build','Build notes',story.steps.map(s=>`<article class="build-step"><h3>${h(s.title)}</h3><p>${h(s.body)}</p></article>`).join('')),
      comparison(p),
      block('the-practice','What changed',`<p>${h(story.practice)}</p><ul class="tags">${story.skills.map(tag).join('')}</ul><p>${h(story.reflection)}</p>`),
      block('scope','Current version',`<p>${h(story.scope)}</p>`));
  }else if(typeof p.detail==='object' && p.detail) {
    blocks.push(block('project-notes','Notes',Object.entries(p.detail).filter(([,v])=>v&&v!==p.summary).map(([k,v])=>`<article class="build-step"><h3>${h(k)}</h3><p>${h(v)}</p></article>`).join('')));
  }else if(p.detail && p.detail!==p.summary) {
    const extra=p.detail.startsWith(p.summary)?p.detail.slice(p.summary.length).trim():p.detail;
    if(extra)blocks.push(block('project-notes','Notes',`<p>${h(extra)}</p>`));
  }
  return blocks.join('');
}
export function projectPage(p,projects,stories) {
  const story=stories[p.id], href=route(p,stories);
  const related=projects.filter(x=>x.category===p.category);
  const next = related[(related.indexOf(p)+1)%related.length];
  return opening(`${p.title} — Ian Gavilan`,p.summary,href,p.videoPoster||p.image) + header(projects.length) + `<main id="main" class="case wrap"><header class="case-intro"><a class="back under" href="/#archive">Project index</a><div class="case-meta">${label(sectionNames[p.category])}<span>${h(p.status)}</span></div><h1>${h(p.title)}</h1><p class="case-deck">${h(p.summary)}</p>${actions(p,story)}${p.tags?.length?`<ul class="tags">${p.tags.map(tag).join('')}</ul>`:''}</header>${projectMedia(p)}${notes(p,story)}<nav class="next-work" aria-label="More projects"><div>${label('Next in '+p.category)}<a href="${route(next,stories)}">${h(next.title)}</a></div><a class="under" href="/#archive">All projects</a></nav></main>` + footer();
}
