(() => {
  const btn=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.mobile-nav');
  if (!btn || !nav) return;
  const close=()=>{nav.hidden=true;btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open navigation')};
  btn.addEventListener('click',()=>{nav.hidden=!nav.hidden;btn.setAttribute('aria-expanded',String(!nav.hidden));btn.setAttribute('aria-label',nav.hidden?'Open navigation':'Close navigation')});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  document.addEventListener('click',e=>{if(!nav.hidden&&!nav.contains(e.target)&&!btn.contains(e.target))close()});
})();