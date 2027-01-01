/* reWavz Research Lab V3: hash routing, library filters, palette review, original-image viewer.
   Static content remains legible with JS off. All actions are local view state only. */
(() => {
  'use strict';
  document.documentElement.classList.add("js-ready");
  const pages=[...document.querySelectorAll('[data-page]')];
  const routes={top:'home',stemlab:'stemlab',sampler:'sampler',bakeoff:'research',decompile:'research',shelf:'research',design:'design',controls:'design',status:'status'};
  const nav=document.querySelector('#main-nav'), menu=document.querySelector('.menu-toggle');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
  function route(){
    const hash=location.hash.slice(1);
    if(hash==='main'){document.querySelector('main').scrollIntoView();return}
    const target=Object.hasOwn(routes,hash)?hash:'top', active=routes[target];
    pages.forEach(p=>p.hidden=p.dataset.page!==active);
    document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    document.title=active==='home'?'reWavz Research Lab | V3':({stemlab:'Stem Lab',sampler:'Sampler',research:'Research Bench',design:'Design Studio',status:'Lab Status'}[active]+' | reWavz Research Lab');
    closeMenu();
    requestAnimationFrame(()=>{
      const secondary=['decompile','shelf','controls'].includes(target);
      if(secondary)document.getElementById(target)?.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
      else window.scrollTo({top:0,behavior:'instant'});
    });
  }
  window.addEventListener('hashchange',route);
  route();
  const filters=[...document.querySelectorAll('[data-filter]')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const kind=btn.dataset.filter;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    document.querySelectorAll('[data-category]').forEach(el=>{el.hidden=kind!=='all'&&el.dataset.category!==kind});
  }));
  const paletteValues={
    a:{suffix:'v1',name:'Original Teal',note:'Original Teal / Graphite · the original V1 visual identity.'},
    b:{suffix:'b-housegold',name:'House Gold',note:'House Gold · graphite, champagne-gold accents and red clip indicators.'},
    c:{suffix:'c-silver',name:'Silver Hardware',note:'Silver Hardware · monochrome graphite, brushed silver, gold selected controls.'}
  };
  const paletteButtons=[...document.querySelectorAll('[data-palette]')];
  paletteButtons.forEach(btn=>btn.addEventListener('click',()=>{
    const v=paletteValues[btn.dataset.palette];if(!v)return;
    paletteButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    for(const [prefix,title] of [['stem','Stem Lab'],['sampler','Sampler']]){
      const path='assets/design/'+(prefix==='stem'?'stemlab':'sampler')+'-ui-concept-'+v.suffix+'.png';
      const img=document.getElementById('compare-'+prefix);
      img.src=path;img.alt=title+' '+v.name;
      document.getElementById('compare-'+prefix+'-link').setAttribute('href',path);
    }
    document.getElementById('compare-note').textContent=v.note+' Rendered concepts, not calibrated recolors.';
  }));
  const search=document.querySelector('#reference-search'), docs=[...document.querySelectorAll('#shelf .docs li')], count=document.querySelector('#shelf-count');
  search.addEventListener('input',()=>{
    const term=search.value.trim().toLowerCase();let n=0;
    docs.forEach(li=>{li.hidden=!li.textContent.toLowerCase().includes(term);if(!li.hidden)n++});
    count.textContent=n+' of '+docs.length+' favorites';
  });
  const dialog=document.getElementById('image-viewer'), img=document.getElementById('viewer-img'), title=document.getElementById('viewer-title'), download=document.getElementById('viewer-download'), indexLabel=document.getElementById('viewer-counter'), prev=document.getElementById('viewer-prev'), next=document.getElementById('viewer-next');
  let images=[], current=0, lastFocus=null;
  function view(i){
    if(i<0||i>=images.length)return;
    current=i;const a=images[i], src=a.getAttribute('href'), name=a.querySelector('img').alt||'Design concept';
    img.src=src;img.alt=name;title.textContent=name;download.href=src;download.download=src.split('/').pop();indexLabel.textContent=(i+1)+' / '+images.length;prev.disabled=i===0;next.disabled=i===images.length-1;
  }
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest('figure a[href^="assets/design/"]');
    if(!a||!a.querySelector('img')||typeof dialog.showModal!=='function')return;
    e.preventDefault();lastFocus=a;
    images=[...document.querySelectorAll('figure a[href^="assets/design/"]')].filter(i=>i.querySelector('img')&&i.getClientRects().length>0);
    const i=images.indexOf(a);if(i<0)return;view(i);dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.viewer-close').focus();
  });
  prev.addEventListener('click',()=>view(current-1));next.addEventListener('click',()=>view(current+1));
  dialog.querySelector('.viewer-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();view(current-1)}if(e.key==='ArrowRight'){e.preventDefault();view(current+1)}});
  dialog.addEventListener('close',()=>{document.body.style.overflow='';img.removeAttribute('src');lastFocus?.focus()});
})();
