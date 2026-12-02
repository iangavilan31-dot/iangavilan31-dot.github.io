(() => {
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const scriptMotion = $('.motion');
  const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let preference = null;
  try { preference = localStorage.getItem('ig-motion'); } catch {}
  function applyMotion() {
    const reduced = systemMotion.matches || preference === 'reduced';
    document.documentElement.classList.toggle('motion-off', reduced);
    if (scriptMotion) {
      scriptMotion.hidden = systemMotion.matches;
      scriptMotion.setAttribute('aria-pressed', String(reduced));
      scriptMotion.textContent = reduced ? 'Motion off' : 'Motion on';
      scriptMotion.setAttribute('aria-label', 'Reduce motion');
    }
  }
  applyMotion();
  systemMotion.addEventListener('change', applyMotion);
  scriptMotion?.addEventListener('click', () => {
    preference = preference === 'reduced' ? 'full' : 'reduced';
    try { localStorage.setItem('ig-motion', preference); } catch {}
    applyMotion();
  });

  const editions = $$('[data-edition]');
  if (editions.length) {
    let current = 0;
    const names = ['Off the Page','Afterlives','Moonbite'];
    const media = ['Interactive music history','Interactive exhibition','Farming survival game'];
    function turn(step) {
      editions[current].hidden = true;
      current = (current + step + editions.length) % editions.length;
      const edition = editions[current];
      edition.hidden = false;
      edition.classList.add('enter');
      $('#sleeve-number').textContent = String(current + 1).padStart(2,'0');
      const name = $('#sleeve-name');
      name.href = edition.querySelector('a').href;
      name.textContent = names[current];
      $('#sleeve-medium').textContent = media[current];
    }
    $$('[data-turn]').forEach(button => button.addEventListener('click', () => turn(Number(button.dataset.turn))));
    $('.player').addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      turn(event.key === 'ArrowRight' ? 1 : -1);
    });
    let start = null;
    let suppressClick = false;
    const stage = $('.sleeve-stage');
    stage.addEventListener('touchstart', event => {
      suppressClick = false;
      start = [event.touches[0].clientX,event.touches[0].clientY];
    }, {passive:true});
    stage.addEventListener('touchend', event => {
      if (!start) return;
      const changed=event.changedTouches[0], x=changed.clientX-start[0], y=changed.clientY-start[1];
      start=null;
      if (Math.abs(x)>45 && Math.abs(x)>Math.abs(y)*1.5) {
        suppressClick=true;
        turn(x<0?1:-1);
        setTimeout(()=>{suppressClick=false;},380);
      }
    }, {passive:true});
    stage.addEventListener('click', event => { if (suppressClick) event.preventDefault(); },true);
  }

  const rows = $$('[data-project]');
  if (rows.length) {
    let category='All', limit=12;
    const search=$('#search'), live=$('#live-only'), more=$('#show-more'), filters=$$('[data-filter]');
    function routeLegacyProject() {
      const match = location.hash.match(/^#project=([a-z0-9-]+)$/i);
      const row = match && rows.find(item => item.dataset.id===match[1]);
      if (row) location.replace(row.querySelector('a').href);
    }
    routeLegacyProject();
    window.addEventListener('hashchange',routeLegacyProject);
    $('.index-tools').hidden = $('.archive-meta').hidden = false;
    const normalize = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const terms = new Map(rows.map(row=>[row,normalize(row.dataset.search)]));
    function filter() {
      const query=normalize(search.value.trim()).split(/\s+/).filter(Boolean);
      let matches=0;
      rows.forEach(row=>{
        const fits=(category==='All'||row.dataset.category===category)&&(!live.checked||row.dataset.live==='true')&&query.every(q=>terms.get(row).includes(q));
        if(fits) matches++;
        row.hidden=!fits||matches>limit;
      });
      filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===category)));
      $('#result-count').textContent=matches ? `Showing ${Math.min(limit,matches)} of ${matches} project${matches===1?'':'s'}` : '0 projects';
      more.hidden=matches<=limit;
      $('#no-results').hidden=matches>0;
    }
    filters.forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;limit=12;filter();}));
    [search,live].forEach(input=>input.addEventListener('input',()=>{limit=12;filter();}));
    more.addEventListener('click',()=>{
      const next=rows.filter(row=>!row.hidden).at(-1);
      limit+=12;filter();
      const visible=rows.filter(row=>!row.hidden), added=visible[visible.indexOf(next)+1];
      added?.querySelector('a').focus({preventScroll:true});
    });
    $('#reset').addEventListener('click',()=>{category='All';limit=12;search.value='';live.checked=false;filter();search.focus();});
    document.addEventListener('keydown',event=>{
      if(event.key==='/'&&!event.ctrlKey&&!event.altKey&&!event.metaKey&&!event.target.closest('textarea,input,[contenteditable]')) {event.preventDefault();search.focus();}
    });
    filter();
  }
  const listen=$('#listen'), panel=$('#audio-player');
  if(listen && panel) {
    listen.hidden=false;
    listen.addEventListener('click',()=>{
      if(panel.hidden) {
        const frame=document.createElement('iframe');
        frame.src='https://www.youtube-nocookie.com/embed/issbFnuFc2g?autoplay=1';
        frame.title='Kenji Bunch — Blue Hour Duo';frame.allow='autoplay; encrypted-media; fullscreen';frame.allowFullscreen=true;
        panel.replaceChildren(frame); panel.hidden=false;
      } else {panel.replaceChildren();panel.hidden=true;}
      listen.classList.toggle('playing',!panel.hidden);
      listen.setAttribute('aria-label',panel.hidden?'Play Blue Hour Duo':'Stop Blue Hour Duo');
      listen.setAttribute('aria-expanded',String(!panel.hidden));
    });
  }
  const copy=$('#copy-email');
  if(copy && navigator.clipboard) {
    copy.hidden=false;
    copy.addEventListener('click',async()=>{
      try {await navigator.clipboard.writeText('iangavilan31@gmail.com');$('#copy-status').textContent='Email address copied.';}
      catch {$('#copy-status').textContent='Select the address above to copy it.';}
    });
  }

  const video=$('#game-reel'), chapters=$$('[data-time]');
  if(video) {
    for(const button of chapters) button.addEventListener('click',()=>{
      const seek=()=>{video.currentTime=Math.min(Number(button.dataset.time),Math.max(0,video.duration-.05));};
      if(video.readyState>=1) seek(); else video.addEventListener('loadedmetadata',seek,{once:true});
      video.play().catch(()=>{});
    });
    function updateChapter() {
      const current=chapters.filter(b=>Number(b.dataset.time)<=video.currentTime).at(-1);
      chapters.forEach(b=>b.setAttribute('aria-current',String(current===b)));
    }
    video.addEventListener('timeupdate',updateChapter);updateChapter();
    document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
  }
  $$('.comparison-range').forEach(range=>{
    const update=()=>{range.parentElement.style.setProperty('--position',range.value+'%');range.setAttribute('aria-valuetext',range.value+' percent earlier version');};
    range.addEventListener('input',update);update();
  });
})();
