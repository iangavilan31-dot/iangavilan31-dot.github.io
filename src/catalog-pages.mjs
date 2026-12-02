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
const opening = (title, description, path, image, home = false) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(title)}</title><meta name="description" content="${h(description)}"><meta name="theme-color" content="#f6f4ed">
<link rel="canonical" href="${root}${path}"><meta property="og:title" content="${h(title)}"><meta property="og:description" content="${h(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${root}${path}"><meta property="og:image" content="${h(new URL(absolute(image || '/assets/project-off-the-page.jpg'),root).href)}">
<link rel="icon" href="/assets/portfolio-mark.svg" type="image/svg+xml"><link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-latin.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="/projects/afterimage/assets/instrument-serif-latin-400-italic-DKMiL14s.woff2" crossorigin>
${home ? '<link rel="preload" as="image" href="/projects/off-the-page/portraits/coltrane.webp">' : ''}
<noscript><style>.transport,.chapters{display:none!important}</style></noscript><link rel="stylesheet" href="/assets/portfolio.css"><script defer src="/assets/portfolio.js"></script></head><body id="top"><a class="skip" href="#main">Skip to content</a>`;
const header = count => `<header class="mast wrap"><a class="identity" href="/" aria-label="Ian Gavilan home"><span class="monogram" aria-hidden="true">ig.</span><span>Ian Gavilan</span></a>
<nav aria-label="Main navigation"><a href="/#work">Selected work</a><a href="/#archive">Archive <sup>${count}</sup></a><a href="/#about">About</a><a class="contact-nav" href="/#contact">Contact</a></nav></header>`;
const footer = () => `<footer class="footer"><div class="wrap footer-in"><a class="identity" href="/"><span class="monogram" aria-hidden="true">ig.</span> Ian Gavilan</a><a href="${profile}">GitHub</a><button class="motion" type="button" hidden>Reduce motion</button><a href="#top">Back to top</a></div></footer></body></html>`;
const sleeveData = [
  { id:'off-the-page', kind:'improv', medium:'Interactive music history', title:'Off the<br><i>Page.</i>', art:'/projects/off-the-page/portraits/coltrane.webp', alt:'Archival portrait of John Coltrane', imprint:'From Bach to bebop', motif:'sound' },
  { id:'afterlives', kind:'stone', medium:'Interactive exhibition', title:'After<i>lives.</i>', art:'/projects/afterlives/assets/aphrodite-cutout.webp', alt:'A marble torso of Aphrodite', imprint:'The Renaissance', motif:'sculpture' },
  { id:'moonbite', kind:'lunar', medium:'Farming survival game', title:'Moon<i>bite.</i>', art:'/assets/project-moonbite.png', alt:'The illustrated garden on Moonbite’s spherical world', imprint:'A garden after dark', motif:'planet' },
];
function sleeve(item, project, stories, index) {
  return `<div class="edition edition-${item.kind}" data-edition${index ? ' hidden' : ''}>
  <div class="disc" aria-hidden="true"><span class="disc-label"><b>IG</b><i></i></span></div>
  <a class="jacket" href="${route(project,stories)}" aria-label="Explore ${h(project.title)}">
    <span class="jacket-rule"><span>Ian Gavilan</span><span>${h(sectionNames[project.category])}</span></span>
    <span class="jacket-title">${item.title}</span><span class="jacket-lines" aria-hidden="true"></span>
    <span class="jacket-photo"><img src="${item.art}" alt="${h(item.alt)}" width="640" height="790"${index ? ' loading="lazy"' : ' fetchpriority="high"'}></span>
    <span class="jacket-bottom"><span>${h(item.imprint)}</span><span class="press-bars" aria-hidden="true"></span></span>
  </a></div>`;
}
function hero(projects,stories) {
  const first = sleeveData[0];
  return `<section class="hero wrap" aria-label="Introduction"><div class="hero-copy"><p class="label intro-label"><span class="short-line"></span> Developer &amp; violist</p><h1>Ian<br><em>Gavilan</em><span class="fullstop">.</span></h1><p class="hero-deck">Games, websites, and experiments in sound.</p><a class="button ink" href="#archive">Browse the archive</a></div>
  <div class="player" aria-label="Featured project sleeves" tabindex="0"><div class="sleeve-stage">${sleeveData.map((item,i)=>sleeve(item,projects.find(p=>p.id===item.id),stories,i)).join('')}</div>
  <div class="player-controls"><div class="sleeve-caption" aria-live="polite">${label('On the sleeve')}<a id="sleeve-name" href="${route(projects.find(p=>p.id===first.id),stories)}">Off the Page</a><span id="sleeve-medium">Interactive music history</span></div>
  <div class="transport" aria-label="Select a featured project"><button type="button" data-turn="-1" aria-label="Previous sleeve"><i class="chevron left"></i></button><span class="counter" aria-hidden="true"><b id="sleeve-number">01</b> / 03</span><button type="button" data-turn="1" aria-label="Next sleeve"><i class="chevron"></i></button></div></div></div></section>`;
}
const highlights = [
  { id:'impossible-lab', kind:'lab', image:'/assets/reel-posters/impossible-lab-materials.jpg', alt:'A frame from the Impossible Lab material study', medium:'First-person puzzle game' },
  { id:'afterlives', kind:'history', image:'/projects/afterlives/assets/aphrodite-cutout.webp', alt:'Marble sculpture from the exhibition', medium:'Interactive exhibition' },
  { id:'moonbite', kind:'moon', image:'/assets/project-moonbite.png', alt:'A garden growing on a tiny spherical moon', medium:'Farming survival prototype' },
];
function highlightsSection(projects,stories) {
  return `<section class="selected" id="work"><div class="wrap"><div class="section-head"><div>${label('Selected work')}<h2>In <em>rotation.</em></h2></div><a class="under" href="#archive">Full project index</a></div><div class="highlight-grid">${highlights.map(item=>{
    const project=projects.find(p=>p.id===item.id);
    return `<a class="highlight" href="${route(project,stories)}"><div class="feature-art art-${item.kind}"><span class="art-lettering" aria-hidden="true">${item.kind==='history'?'Afterlives':item.kind==='lab'?'LAB':'Orbit'}</span><img src="${item.image}" alt="${item.alt}" loading="lazy" width="640" height="430"></div><div class="feature-foot"><div>${label(item.medium)}<h3>${h(project.title)}</h3></div><span class="feature-go" aria-hidden="true">+</span></div></a>`;
  }).join('')}</div></div></section>`;
}
function archiveSection(projects,stories) {
  const categories = ['Games','Web','Apps','Creative','Research'];
  const rows = [...projects].sort((a,b)=>a.title.localeCompare(b.title,'en')).map((p,i)=>{
    const available = Boolean(p.url && !/\.(zip|dmg|exe|mp4)(?:$|[?#])/i.test(p.url) && ['Live demo','Archived demo'].includes(p.status));
    return `<li data-project data-id="${h(p.id)}" data-category="${h(p.category)}" data-live="${available}" data-search="${h([p.title,p.id,p.category,p.status,...p.tags,p.summary].join(' ').toLowerCase())}"><a class="index-row" href="${route(p,stories)}"><span class="row-number">${String(i+1).padStart(2,'0')}</span><span class="row-name">${h(p.title)}</span><span class="row-category">${h(sectionNames[p.category])}</span><span class="row-status">${h(p.status)}</span><span class="row-plus" aria-hidden="true">+</span></a></li>`;
  }).join('');
  return `<section class="archive wrap" id="archive"><div class="section-head"><div>${label('Project index')}<h2>The <em>archive.</em></h2></div><span class="total-label">${projects.length} projects</span></div>
  <div class="index-tools" hidden><div class="filters" role="group" aria-label="Project category">${['All',...categories].map((x,i)=>`<button type="button" aria-pressed="${i===0}" data-filter="${x}">${x}</button>`).join('')}</div><label class="search"><span class="magnifier" aria-hidden="true"></span><input type="search" id="search" aria-label="Search projects" placeholder="Search the archive"><kbd>/</kbd></label></div>
  <div class="archive-meta" hidden><span id="result-count" role="status"></span><label><input type="checkbox" id="live-only"> Live demos only</label></div>
  <ul class="index-list">${rows}</ul><p id="no-results" hidden>No projects match this search. <button class="under" id="reset">Clear filters</button></p>
  <div class="more"><button class="button outline" id="show-more" type="button" hidden>Show more projects</button></div></section>`;
}
function about() {
  return `<section class="about" id="about"><div class="wrap about-grid"><figure class="portrait"><img src="/assets/ian-gavilan-beach.jpg" alt="Ian Gavilan at the beach" loading="lazy" width="1206" height="2179"></figure><div class="about-copy">${label('About Ian')}<h2>At the keyboard.<br><em>On the viola.</em></h2><p>I’m a student developer and violist. Some projects start at the music stand. Others start with a game mechanic I want to try, or a website I wish existed.</p><div id="music" class="recording"><div class="small-record" aria-hidden="true"></div><div>${label('Performance recording')}<h3>Blue Hour Duo</h3><p>Kenji Bunch · 2022</p></div><button type="button" id="listen" aria-label="Play Blue Hour Duo" hidden><span class="play-mark" aria-hidden="true"></span></button></div><div id="audio-player" hidden></div><a class="under listen-source" href="${musicUrl}">Watch the original performance</a></div></div></section>
  <section class="contact wrap" id="contact">${label('Contact')}<h2>Get in <em>touch.</em></h2><div class="contact-line"><a class="email" href="mailto:${email}">${email}</a><button id="copy-email" class="under" type="button" hidden>Copy email</button></div><p id="copy-status" role="status"></p></section>`;
}
export function homePage(projects,stories) {
  return opening('Ian Gavilan — Games, Web & Sound','Games, websites, and experiments in sound by student developer and violist Ian Gavilan.','/','/assets/project-off-the-page.jpg',true) + header(projects.length) + '<main id="main">' + hero(projects,stories) + highlightsSection(projects,stories) + archiveSection(projects,stories) + about() + '</main>' + footer();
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
    <figcaption>${label('Gameplay reel')}${chapters.length ? `<div class="chapters" aria-label="Gameplay chapters">${chapters.map(c=>`<button type="button" data-time="${c.time}" title="${h(c.description)}"><span>0:${String(Math.floor(c.time)).padStart(2,'0')}</span> ${h(c.title)}</button>`).join('')}</div><details><summary>Reel description</summary>${chapters.map(c=>`<p><b>${h(c.title)}.</b> ${h(c.description)}</p>`).join('')}</details>`:''}</figcaption></figure>`;
  }
  return p.image ? `<figure class="case-media still"><img src="${h(absolute(p.image))}" alt="${h(p.title)} project screenshot" fetchpriority="high"><figcaption>${h(p.title)} · Project view</figcaption></figure>` : '';
}
function comparison(p) {
  const c=p.comparison;
  if(!c) return '';
  return `<section class="case-block"><div>${label('Visual development')}<h2>Before &amp; <em>after.</em></h2></div><div><div class="comparison-stage" style="--position:50%"><img src="${absolute(c.after)}" alt="${h(c.afterLabel)}" loading="lazy"><img class="earlier" src="${absolute(c.before)}" alt="${h(c.beforeLabel)}" loading="lazy"><span class="divider" aria-hidden="true"></span><input type="range" min="0" max="100" value="50" class="comparison-range" aria-label="Compare earlier and current lighting"></div><div class="compare-label"><span>${h(c.beforeLabel)}</span><span>${h(c.afterLabel)}</span></div><p>${h(c.caption)}</p></div></section>`;
}
function notes(p,story) {
  const blocks=[];
  const block=(id,title,content)=>`<section class="case-block" id="${id}"><div><h2>${title}</h2></div><div>${content}</div></section>`;
  if(story){
    blocks.push(block('the-question','The <em>idea.</em>',`<h3>${h(story.question)}</h3><p>${h(story.approach)}</p>`),
      block('the-build','The <em>build.</em>',story.steps.map(s=>`<article class="build-step"><h3>${h(s.title)}</h3><p>${h(s.body)}</p></article>`).join('')),
      comparison(p),
      block('the-practice','In <em>practice.</em>',`<p>${h(story.practice)}</p><ul class="tags">${story.skills.map(tag).join('')}</ul><p>${h(story.reflection)}</p>`),
      block('scope','Project <em>status.</em>',`<p>${h(story.scope)}</p>`));
  }else if(typeof p.detail==='object' && p.detail) {
    blocks.push(block('project-notes','Project <em>notes.</em>',Object.entries(p.detail).filter(([,v])=>v&&v!==p.summary).map(([k,v])=>`<article class="build-step"><h3>${h(k)}</h3><p>${h(v)}</p></article>`).join('')));
  }else if(p.detail && p.detail!==p.summary) {
    const extra=p.detail.startsWith(p.summary)?p.detail.slice(p.summary.length).trim():p.detail;
    if(extra)blocks.push(block('project-notes','Project <em>notes.</em>',`<p>${h(extra)}</p>`));
  }
  return blocks.join('');
}
export function projectPage(p,projects,stories) {
  const story=stories[p.id], href=route(p,stories);
  const related=projects.filter(x=>x.category===p.category);
  const next = related[(related.indexOf(p)+1)%related.length];
  return opening(`${p.title} — Ian Gavilan`,p.summary,href,p.videoPoster||p.image) + header(projects.length) + `<main id="main" class="case wrap"><header class="case-intro"><a class="back under" href="/#archive">Project index</a><div class="case-meta">${label(sectionNames[p.category])}<span>${h(p.status)}</span></div><h1>${h(p.title)}<span class="fullstop">.</span></h1><p class="case-deck">${h(p.summary)}</p>${actions(p,story)}${p.tags?.length?`<ul class="tags">${p.tags.map(tag).join('')}</ul>`:''}</header>${projectMedia(p)}${notes(p,story)}<nav class="next-work" aria-label="More projects"><div>${label('Next in '+p.category)}<a href="${route(next,stories)}">${h(next.title)}</a></div><a class="under" href="/#archive">Full project index</a></nav></main>` + footer();
}
