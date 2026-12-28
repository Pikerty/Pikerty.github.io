/* v26 Liquid Glass bottom navigation — independent module.
   Restructures existing .tabbar markup into: circular back + capsule(5 tabs).
   Spring droplet (rAF, transform/opacity only), drag-to-snap, cross-page
   continuity via View Transitions, sessionStorage fallback. */
(function(){
'use strict';
var bar=document.querySelector('.tabbar');if(!bar||bar.dataset.lg)return;
var inner=bar.querySelector('.tabbar-in');if(!inner)return;
var all=Array.prototype.slice.call(inner.querySelectorAll('.tab'));
var back=all.filter(function(t){return t.dataset.tab==='back'})[0];
var tabs=all.filter(function(t){return t.dataset.tab!=='back'});
if(!back||tabs.length!==5)return;
bar.dataset.lg='1';
/* sub-page -> tab mapping */
var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
var map={'index.html':'home','':'home','tools.html':'tools',
 'benefits.html':'benefits','offers.html':'benefits',
 'library.html':'mine','favorites.html':'mine'};
var want=map[page]||'resources';
var current=tabs.filter(function(t){return t.dataset.tab===want})[0]||tabs[0];
tabs.forEach(function(t){
 var on=t===current;t.classList.toggle('on',on);
 if(on)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current');
});
/* restructure DOM */
back.classList.remove('tab');back.classList.add('lg-back');
var capsule=document.createElement('div');capsule.className='lg-capsule';
capsule.setAttribute('role','group');
var droplet=document.createElement('span');droplet.className='lg-droplet';
droplet.setAttribute('aria-hidden','true');capsule.appendChild(droplet);
tabs.forEach(function(t){capsule.appendChild(t)});
inner.textContent='';inner.appendChild(back);inner.appendChild(capsule);
/* SVG refraction enhancement (Chromium backdrop-filter:url); others keep blur */
try{
 if(window.CSS&&CSS.supports('backdrop-filter','url(#lg-refract)')){
  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('aria-hidden','true');
  svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  svg.innerHTML='<filter id="lg-refract"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="10"/></filter>';
  document.body.appendChild(svg);
  capsule.style.backdropFilter='url(#lg-refract) blur(16px) saturate(180%)';
  back.style.backdropFilter='url(#lg-refract) blur(16px) saturate(180%)';
 }
}catch(e){}
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var vt=('startViewTransition' in document);
/* spring state */
var x=0,w=0,vx=0,vw=0,tx=0,tw=0,raf=0,pressScale=1,targetScale=1;
function geom(tab){return{x:tab.offsetLeft,w:tab.offsetWidth}}
function render(){
 var stretch=reduced?1:1+Math.min(.22,Math.abs(vx)*.0009);
 droplet.style.width=w+'px';
 droplet.style.transform='translateX('+x+'px) scale('+(stretch*pressScale)+','+pressScale+')';
}
function tick(){
 var k=reduced?1:.16,d=reduced?0:.72;
 vx=(vx+(tx-x)*k)*d;vw=(vw+(tw-w)*k)*d;
 x+=vx;w+=vw;pressScale+=(targetScale-pressScale)*.25;
 render();
 if(Math.abs(tx-x)>.4||Math.abs(tw-w)>.4||Math.abs(vx)>.4||Math.abs(pressScale-targetScale)>.01){
  raf=requestAnimationFrame(tick);
 }else{x=tx;w=tw;vx=vw=0;pressScale=targetScale;render();raf=0}
}
function glide(tab){var g=geom(tab);tx=g.x;tw=g.w;
 if(reduced){x=tx;w=tw;render();return}
 if(!raf)raf=requestAnimationFrame(tick)}
function place(tab){var g=geom(tab);x=tx=g.x;w=tw=g.w;vx=vw=0;render();
 droplet.classList.add('live')}
/* initial: VT morphs droplet across pages; without VT, slide from stored tab */
var prev=null;try{prev=sessionStorage.getItem('lg-tab')}catch(e){}
var prevTab=(!vt&&prev&&prev!==want)?tabs.filter(function(t){return t.dataset.tab===prev})[0]:null;
requestAnimationFrame(function(){
 if(prevTab){place(prevTab);requestAnimationFrame(function(){glide(current)})}
 else place(current);
});
window.addEventListener('resize',function(){place(current)},{passive:true});
window.addEventListener('orientationchange',function(){setTimeout(function(){place(current)},80)},{passive:true});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(current)});
function remember(tab){try{sessionStorage.setItem('lg-tab',tab.dataset.tab)}catch(e){}}
/* sheen follows pointer */
capsule.addEventListener('pointermove',function(e){
 var r=capsule.getBoundingClientRect();
 capsule.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
},{passive:true});
/* press + drag: droplet follows finger, release snaps + navigates.
   Plain tap keeps native link behaviour; drag suppresses the click. */
capsule.addEventListener('dragstart',function(e){e.preventDefault()});
var drag=null,suppress=false;
capsule.addEventListener('pointerdown',function(e){
 var t=e.target.closest&&e.target.closest('.tab');if(!t)return;
 drag={x0:e.clientX,tab:t,moved:false};
 targetScale=1.08;droplet.classList.add('press');
 glide(t);if(!raf&&!reduced)raf=requestAnimationFrame(tick);
 try{capsule.setPointerCapture(e.pointerId)}catch(err){}
},{passive:true});
capsule.addEventListener('pointermove',function(e){
 if(!drag)return;
 if(Math.abs(e.clientX-drag.x0)>8)drag.moved=true;
 if(!drag.moved)return;
 var r=capsule.getBoundingClientRect();
 var rel=Math.min(Math.max(e.clientX-r.left,0),r.width);
 var hit=tabs.filter(function(t){return rel>=t.offsetLeft&&rel<t.offsetLeft+t.offsetWidth})[0];
 if(hit){drag.tab=hit;tx=rel-tw/2;if(!raf&&!reduced)raf=requestAnimationFrame(tick)}
},{passive:true});
function endDrag(){
 if(!drag)return;var d=drag;drag=null;
 targetScale=1;droplet.classList.remove('press');
 if(d.moved){
  suppress=true;glide(d.tab);
  if(d.tab!==current){remember(d.tab);
   setTimeout(function(){location.href=d.tab.href},reduced?0:240);}
 }else glide(current);
}
capsule.addEventListener('pointerup',endDrag,{passive:true});
capsule.addEventListener('pointercancel',function(){
 drag=null;targetScale=1;droplet.classList.remove('press');glide(current)},{passive:true});
capsule.addEventListener('click',function(e){
 if(suppress){e.preventDefault();e.stopPropagation();suppress=false;return}
 var t=e.target.closest&&e.target.closest('.tab');if(t)remember(t);
},true);
})();
