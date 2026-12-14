const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const number = n => String(n).padStart(2,'0')
const stamp = p => '0:' + number(Math.round(p.reel.duration))
export function feature(p,i) {
  const home = escape(p.url)
  return `<article>
    <a class="frame" href="${home}" aria-label="Open ${escape(p.title)}">
      <img src="${escape(p.image)}" alt="" loading="${i<2?'eager':'lazy'}" decoding="async" ${i===0?'fetchpriority="high"':''}>
      ${p.hover ? `<img class="alt" src="${p.hover}" alt="" loading="lazy">` : ''}
    </a>
    <div class="meta"><span class="label">${number(i+1)} &nbsp; / &nbsp; ${escape(p.discipline)}</span><a class="notes" data-info="${p.id}" href="#project=${p.id}">Project notes <span>+</span></a></div>
    <h3><a href="${home}">${escape(p.title)} <span aria-hidden="true"><i class="diag" aria-hidden="true"></i></span></a></h3>
    <p>${escape(p.summary)}</p>
  </article>`
}
export function player(p) {
 return `<video controls playsinline preload="none" poster="${escape(p.videoPoster||p.image)}" aria-label="${escape(p.title)} gameplay" src="${escape(p.video)}"></video>
  <div class="meta"><span class="label">${escape(p.status)} · ${stamp(p)}${p.audio?' · Sound':' · Silent'}</span><a href="./making/${p.id}/">Build notes <i class="diag" aria-hidden="true"></i></a></div>
  <h3>${escape(p.title)}</h3><p>${escape(p.summary)}</p>
  <div class="actions">${p.url?`<a href="${escape(p.url)}">${p.url.endsWith('.zip')?'Download for Windows ↓':'Play in browser'}</a>`:''}<a href="${p.video}">Open video <i class="diag" aria-hidden="true"></i></a></div>`
}
export function track(p,i) {
  return `<a class="track" href="./making/${p.id}/" data-video="${p.id}" ${i?'':'aria-current="true"'}><img loading="lazy" src="${escape(p.videoPoster||p.image)}" alt=""><span>${escape(p.title)}</span><small>${stamp(p)}</small></a>`
}
export function row(p,i) {
 const href=p.url && !p.url.endsWith('.zip') ? p.url : p.video ? './making/'+p.id+'/' : p.sourceUrl
 return `<div class="row" data-id="${p.id}"><a href="${escape(href)}"><small>${number(i+1)}</small><strong>${escape(p.title)}</strong><span>${escape(p.category)}</span><span>${escape(p.status)}</span><b aria-hidden="true"><i class="diag" aria-hidden="true"></i></b></a><a class="notes" data-info="${p.id}" href="#project=${p.id}" aria-label="Notes for ${escape(p.title)}">+</a></div>`
}
export function details(p) {
 const info=Array.isArray(p.detail)?p.detail:[p.detail]
 const links=[p.url&&[p.url,p.url.endsWith('.zip')?'Windows download ↓':p.category==='Games'?'Play in browser':'Open project'],['spectral','concrete-dreams','ember'].includes(p.id)&&['./projects/ember/?piece=sundown','Follow Sundown'],p.category==='Games'&&['./making/'+p.id+'/','Build notes'],p.sourceUrl&&[p.sourceUrl,'Source code']].filter(Boolean)
 return `<h2 id="detail-title">${escape(p.title)}</h2>
   <div class="label">${escape([p.status,...p.tags].join(' · '))}</div>
   <div class="actions">${links.map(([url,title])=>`<a href="${escape(url)}">${title}</a>`).join('')}</div>
   ${p.video?player(p).split('</video>')[0]+'</video>':p.image?`<img src="${escape(p.image)}" alt="${escape(p.title)} preview">`:''}
   <p>${escape(p.summary)}</p>
   ${info.filter(Boolean).map(s=>`<p>${escape(s)}</p>`).join('')}`
}
