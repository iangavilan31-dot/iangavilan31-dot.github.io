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

  const book = $('.notebook');
  if (book) {
    const spreads = Array.from(book.querySelectorAll('[data-spread]'));
    const aliases = { '#work': 'inside-cover', '#about': 'inside-cover', '#music': 'note-viola' };
    let visible = null;

    function destination(hash) {
      const id = aliases[hash] || hash.slice(1);
      return spreads.find(spread => spread.id === id);
    }
    function show(page, focusHeading = false) {
      if (!page) return;
      if (visible && visible !== page) {
        visible.querySelectorAll('video').forEach(video => video.pause());
      }
      for (const spread of spreads) {
        spread.hidden = spread !== page;
        spread.classList.toggle('is-opening', spread === page && visible !== null && visible !== page);
      }
      visible = page;
      if (focusHeading) {
        page.querySelector('h1, h2').focus({ preventScroll: true });
        book.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }
    function followLocation() {
      const page = destination(location.hash);
      if (page) show(page);
      else if (!location.hash) show(spreads[0]);
    }
    show(destination(location.hash) || spreads[0]);
    book.classList.add('book-ready');
    document.addEventListener('click', event => {
      const anchor = event.target.closest('a[href]');
      if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(anchor.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
      const page = destination(url.hash);
      if (!page) return;
      event.preventDefault();
      if (location.hash !== url.hash) history.pushState(null, '', url.hash);
      show(page, true);
    });
    window.addEventListener('popstate', followLocation);
    window.addEventListener('hashchange', followLocation);
    book.addEventListener('keydown', event => {
      if (event.target.closest('input,video,textarea') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const next = spreads[spreads.indexOf(visible) + (event.key === 'ArrowRight' ? 1 : -1)];
      if (!next) return;
      event.preventDefault();
      history.pushState(null, '', '#' + next.id);
      show(next, true);
    });
    const music = $('#viola-excerpt'), cursor = $('.time-cursor');
    if (music && cursor) {
      const track = () => {
        // The recording excerpt starts at 24.8 s. The study covers 25.30–26.55 s.
        const fraction = (music.currentTime - .5) / 1.25;
        cursor.hidden = fraction < 0 || fraction > 1 || music.ended;
        cursor.style.setProperty('--playhead', (Math.max(0, Math.min(1, fraction)) * 100) + '%');
      };
      ['timeupdate','seeking','ended'].forEach(name => music.addEventListener(name, track));
    }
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
  const copy=$('#copy-email');
  if(copy && navigator.clipboard) {
    copy.hidden=false;
    copy.addEventListener('click',async()=>{
      try {await navigator.clipboard.writeText('iangavilan31@gmail.com');$('#copy-status').textContent='Email address copied.';}
      catch {$('#copy-status').textContent='Select the address above to copy it.';}
    });
  }

  function setupReel(video, chapters, timeKey) {
    if (!video) return;
    for (const button of chapters) button.addEventListener('click', () => {
      const seek = () => { video.currentTime = Math.min(Number(button.dataset[timeKey]), Math.max(0, video.duration - .05)); };
      if (video.readyState >= 1) seek(); else video.addEventListener('loadedmetadata', seek, {once:true});
      video.play().catch(() => {});
    });
    function updateChapter() {
      const current = chapters.filter(button => Number(button.dataset[timeKey]) <= video.currentTime).at(-1);
      chapters.forEach(button => button.setAttribute('aria-current', String(current === button)));
    }
    video.addEventListener('timeupdate', updateChapter);
    updateChapter();
  }
  setupReel($('#game-reel'), $$('[data-time]'), 'time');
  setupReel($('#notebook-moon-reel'), $$('[data-moon-time]'), 'moonTime');
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) $$('video').forEach(video => video.pause());
  });
  $$('.comparison-range').forEach(range=>{
    const update=()=>{range.parentElement.style.setProperty('--position',range.value+'%');range.setAttribute('aria-valuetext',range.value+' percent earlier version');};
    range.addEventListener('input',update);update();
  });
})();
