document.addEventListener('DOMContentLoaded',()=>{const btn=document.querySelector('.menu-toggle');const nav=document.querySelector('#site-nav');if(!btn||!nav)return;btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});});
document.addEventListener('DOMContentLoaded',()=>{
 const config=window.OPENLAB_MEDIA||{};
 document.querySelectorAll('[data-product-media]').forEach(section=>{
  const slug=section.dataset.productMedia,c=config[slug]||{},gallery=section.querySelector('.media-gallery'),figure=document.querySelector('[data-product-image="'+slug+'"]');
  const photo=(src,main=false)=>{if(!src)return;const img=new Image();img.alt=slug+' product photograph';img.onload=()=>{if(main&&figure){figure.replaceChildren(img);}else{gallery.append(img);section.hidden=false;}};img.onerror=()=>console.warn('OpenLab image failed:',src);img.src=src;};
  photo(c.image,true);
  (c.videos||[]).forEach(src=>{if(!src)return;const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';if(c.image)v.poster=c.image;v.src=src;gallery.append(v);section.hidden=false;v.addEventListener('error',()=>{const p=document.createElement('p');p.className='media-error';p.textContent='Video unavailable. Check file path or MP4 encoding: '+src;gallery.append(p);},{once:true});});
  (c.photos||[]).forEach(src=>photo(src));
 });
});
