(function(){
'use strict';
var I=window.PIKERTY_I18N||{langs:['zh-CN'],ui:{},cat:{},enum:{}};
/* v20 fix: PIKERTY_CATEGORIES was never defined (stats showed 0, category grid/filter empty) */
if(!window.PIKERTY_CATEGORIES){window.PIKERTY_CATEGORIES=['ai','courses','certificates','benefits','developer','research','tools','software','browser','utilities','life','humanities','finance','abroad','news'].map(function(id){return{id:id,title:id}})}
var params=new URLSearchParams(location.search);
var lang=params.get('lang')||'';
try{if(!lang)lang=localStorage.getItem('pikerty-lang')||''}catch(e){}
if(I.langs.indexOf(lang)<0){var nav=(navigator.language||'en');lang=I.langs.indexOf(nav)>-1?nav:(nav.indexOf('zh')===0?'zh-CN':(I.langs.indexOf(nav.slice(0,2))>-1?nav.slice(0,2):'en'));}
function t(k){return (I.ui[lang]&&I.ui[lang][k])||(I.ui.en&&I.ui.en[k])||(I.ui['zh-CN']&&I.ui['zh-CN'][k])||k}
function isZh(){return lang==='zh-CN'||lang==='zh-TW'}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function enVal(v){return isZh()?v:(I.enum[v]||v)}
function rName(r){return isZh()?r.name:(r.name_en||r.name)}
function rDesc(r){return isZh()?r.description:(r.description_en||r.description)}
function catTitle(id){var c=I.cat[lang]&&I.cat[lang][id];if(c)return c.title;var f=(window.PIKERTY_CATEGORIES||[]).find(function(x){return x.id===id});return f?f.title:id}
function catDesc(id){var c=I.cat[lang]&&I.cat[lang][id];return c?c.desc:''}
function typeName(r){return r.resource_type==='tool'?t('ext_tool'):r.resource_type==='local'?t('local_res'):t('ext_res')}
function fmtDate(s){if(!s)return '';var d=new Date(s+'T00:00:00');try{return new Intl.DateTimeFormat(lang,{year:'numeric',month:'short',day:'numeric'}).format(d)}catch(e){return s}}
function L2(z,e){return isZh()?z:e}
/* Expiry dates are Asia/Shanghai calendar dates (site audience), not UTC:
   UTC would keep an offer "valid" until 08:00 CST the day after it ends. */
var _shFmt=null;try{_shFmt=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'})}catch(e){}
function shDate(offsetDays){var d=new Date(Date.now()+(offsetDays||0)*864e5);
 if(_shFmt){var p={};_shFmt.formatToParts(d).forEach(function(x){p[x.type]=x.value});return p.year+'-'+p.month+'-'+p.day}
 return new Date(d.getTime()+8*3600e3).toISOString().slice(0,10)} /* fallback: fixed UTC+8 (no DST in CN) */
window.__pikertyShDate=shDate;
function isExpired(r){return !!(r.expires_at&&r.expires_at<shDate(0))}
/* URL scheme allowlist for data-driven hrefs: esc() stops attribute breakout
   but not javascript:/data: schemes, so validate before interpolation
   (the v21 MutationObserver cleanup stays as defense-in-depth). */
function safeUrl(u){u=String(u||'').trim();return /^(https?:\/\/|mailto:|#|downloads\/[\w.\/-]+$|[\w-]+\.html([?#].*)?$)/i.test(u)?u:'#'}
window.__pikertySafeUrl=safeUrl;
/* Lazy data loader: pages without a resource list (about/404/submit) skip the
   ~270KB data/resources.js; palette/compare/report load it on first use. */
window.__pikertyLoadResources=function(cb){
 if(window.PIKERTY_RESOURCES&&window.PIKERTY_RESOURCES.length){if(cb)cb();return}
 if(window.__pikertyResQueue){window.__pikertyResQueue.push(cb);return}
 window.__pikertyResQueue=[cb];
 var sc=document.createElement('script');sc.src='data/resources.js?v=3932af8b';
 sc.onload=function(){var q=window.__pikertyResQueue;window.__pikertyResQueue=null;q.forEach(function(f){if(f)f()})};
 sc.onerror=function(){window.__pikertyResQueue=null};
 document.head.appendChild(sc)};
function withLang(href){if(!href||/^(https?:|mailto:|#|downloads\/)/.test(href))return href;var u=new URL(href,location.href);u.searchParams.set('lang',lang);return u.pathname.split('/').pop()+u.search+u.hash}
document.documentElement.lang=lang;
document.documentElement.dir=lang==='ar'?'rtl':'ltr';
try{localStorage.setItem('pikerty-lang',lang)}catch(e){}
/* hreflang + canonical */
(function(){var base='https://Pikerty.github.io/'+(location.pathname.split('/').pop()||'index.html');I.langs.forEach(function(l){var link=document.createElement('link');link.rel='alternate';link.hreflang=l;link.href=base+'?lang='+l;document.head.appendChild(link)});var x=document.createElement('link');x.rel='alternate';x.hreflang='x-default';x.href=base;document.head.appendChild(x);})();
/* static i18n */
document.querySelectorAll('[data-i18n]').forEach(function(el){el.textContent=t(el.dataset.i18n)});
document.querySelectorAll('[data-i18n-ph]').forEach(function(el){el.placeholder=t(el.dataset.i18nPh)});
document.querySelectorAll('[data-i18n-aria]').forEach(function(el){el.setAttribute('aria-label',t(el.dataset.i18nAria))});
var cat=document.body.dataset.category||'';
var pageTitleKey=document.body.dataset.titleKey||'';
if(pageTitleKey)document.title=(pageTitleKey.indexOf('cat:')===0?catTitle(pageTitleKey.slice(4)):t(pageTitleKey))+' — PIKERTY';
var meta=document.querySelector('meta[name="description"]');
if(meta&&document.body.dataset.descKey){var dk=document.body.dataset.descKey;meta.content=dk.indexOf('cat:')===0?catDesc(dk.slice(4)):t(dk)}
var h1=document.querySelector('[data-page-h1]');if(h1)h1.textContent=cat==='offers'?t('offers_title'):catTitle(cat);
var sub=document.querySelector('[data-page-sub]');if(sub)sub.textContent=cat==='offers'?t('offers_desc'):catDesc(cat);
/* language selector */
(function(){
 var host=document.querySelector('.top-actions');if(!host)return;
 var wrap=document.createElement('div');wrap.className='langwrap';
 var names={};I.langs.forEach(function(l){names[l]=(I.ui[l]&&I.ui[l].lang_name)||l});
 wrap.innerHTML='<button class="langbtn" aria-haspopup="menu" aria-expanded="false" aria-label="Language"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg><span>'+esc(names[lang])+'</span></button><div class="langmenu" role="menu" hidden>'+I.langs.map(function(l){return '<button role="menuitemradio" aria-checked="'+(l===lang)+'" data-lang="'+esc(l)+'"><span>'+esc(names[l])+'</span><span class="check" aria-hidden="true">✓</span></button>'}).join('')+'</div>';
 host.insertBefore(wrap,host.firstChild);
 var btn=wrap.querySelector('.langbtn'),menu=wrap.querySelector('.langmenu');
 function close(){menu.hidden=true;btn.setAttribute('aria-expanded','false')}
 btn.onclick=function(e){e.stopPropagation();menu.hidden=!menu.hidden;btn.setAttribute('aria-expanded',String(!menu.hidden))};
 document.addEventListener('click',function(e){if(!wrap.contains(e.target))close()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
 menu.querySelectorAll('[data-lang]').forEach(function(b){b.onclick=function(){try{localStorage.setItem('pikerty-lang',b.dataset.lang)}catch(e){}var u=new URL(location.href);u.searchParams.set('lang',b.dataset.lang);location.href=u.toString()}});
})();

/* v4.1 theme (day/night) + centered hidden search */
(function(){
 var root=document.documentElement;
 function curTheme(){return root.dataset.theme==='light'?'light':'dark'}
 function setTheme(th,save){root.dataset.theme=th;var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}m.content=th==='light'?'#f5f5f7':'#050505';if(save){try{localStorage.setItem('pikerty-theme',th)}catch(e){}}}
 if(!root.dataset.theme){var saved='';try{saved=localStorage.getItem('pikerty-theme')||''}catch(e){}setTheme(saved==='light'||saved==='dark'?saved:(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'),false)}else setTheme(curTheme(),false);
 var host=document.querySelector('.top-actions');
 var themeNames={'zh-CN':'切换昼夜模式','zh-TW':'切換晝夜模式',en:'Toggle day / night',ja:'昼夜モード切替',ko:'주야 모드 전환',es:'Cambiar día / noche',pt:'Alternar dia / noite',fr:'Basculer jour / nuit',de:'Tag / Nacht umschalten',ru:'День / ночь',ar:'تبديل النهار / الليل',hi:'दिन / रात बदलें'};
 if(host){
  var tb=document.createElement('button');tb.type='button';tb.className='iconbtn themebtn';tb.setAttribute('aria-label',themeNames[lang]||themeNames.en);tb.title=tb.getAttribute('aria-label');
  tb.innerHTML='<svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13.2A8.2 8.2 0 1 1 10.8 4 6.6 6.6 0 0 0 20 13.2z"/></svg>';
  host.appendChild(tb);
  tb.onclick=function(){setTheme(curTheme()==='light'?'dark':'light',true)};
 }
 /* header search icon -> centered expanding panel */
 var gs=document.createElement('div');gs.className='globalsearch';gs.setAttribute('role','search');
 gs.innerHTML='<form action="resources.html" method="get"><input name="q" type="search" placeholder="'+esc(t('search_ph'))+'" aria-label="'+esc(t('search'))+'"><input type="hidden" name="lang" value="'+esc(lang)+'"><button type="submit">'+esc(t('search_btn'))+'</button></form>';
 document.body.appendChild(gs);
 var gInput=gs.querySelector('input[name="q"]');
 function closeGlobal(){gs.classList.remove('open')}
 var headerSearch=host?host.querySelector('a.iconbtn'):null;
 if(headerSearch){
  headerSearch.addEventListener('click',function(e){
   e.preventDefault();
   var willOpen=!gs.classList.contains('open');
   gs.classList.toggle('open',willOpen);
   if(willOpen)setTimeout(function(){gInput.focus({preventScroll:true})},320);
  });
 }
 document.addEventListener('click',function(e){if(gs.classList.contains('open')&&!gs.contains(e.target)&&!(headerSearch&&headerSearch.contains(e.target)))closeGlobal()});
 /* hero search: hidden behind centered icon, morphs open */
 var heroForm=document.querySelector('.hero .searchbar');
 if(heroForm){
  heroForm.classList.add('search-morph','open');
  var input=heroForm.querySelector('input'),go=heroForm.querySelector('button');
  if(go)go.classList.add('search-go');
  var toggle=document.createElement('button');toggle.type='button';toggle.className='search-toggle';toggle.setAttribute('aria-label',t('search'));toggle.setAttribute('aria-expanded','false');
  toggle.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
  heroForm.insertBefore(toggle,heroForm.firstChild);
  var closeBtn=document.createElement('button');closeBtn.type='button';closeBtn.className='search-close';closeBtn.setAttribute('aria-label','Close');closeBtn.textContent='×';
  heroForm.appendChild(closeBtn);
  function openHero(){if(heroForm.classList.contains('open'))return;heroForm.classList.add('open');toggle.setAttribute('aria-expanded','true');setTimeout(function(){input.focus({preventScroll:true})},380)}
  function closeHero(){heroForm.classList.remove('open');toggle.setAttribute('aria-expanded','false');input.blur()}
  toggle.onclick=function(){heroForm.classList.contains('open')?input.focus({preventScroll:true}):openHero()};
  heroForm.addEventListener('click',function(e){if(!heroForm.classList.contains('open')){e.preventDefault();openHero()}});
  closeBtn.onclick=function(e){e.stopPropagation();closeHero()};
  document.addEventListener('click',function(e){if(heroForm.classList.contains('open')&&!heroForm.contains(e.target)&&!input.value)closeHero()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeHero();closeGlobal()}});
 }else{
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeGlobal()});
 }
})();
/* preserve lang on internal links */
document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(h&&!/^(https?:|mailto:|#)/.test(h)&&h.indexOf('.html')>-1)a.setAttribute('href',withLang(h))});
document.querySelectorAll('form[action]').forEach(function(f){var inp=document.createElement('input');inp.type='hidden';inp.name='lang';inp.value=lang;f.appendChild(inp)});
/* favorites */
var favs=[];try{favs=JSON.parse(localStorage.getItem('pikerty-favs')||'[]')}catch(e){}if(!Array.isArray(favs))favs=[];
function saveFavs(){try{localStorage.setItem('pikerty-favs',JSON.stringify(favs))}catch(e){}}
var R=window.PIKERTY_RESOURCES||[];
function domainOf(r){try{return new URL(r.official_url).hostname.replace(/^www\./,'')}catch(e){return 'pikerty.github.io'}}
function coverHTML(r,large){
 var d=domainOf(r),h=0;for(var i=0;i<r.id.length;i++)h=(h*31+r.id.charCodeAt(i))%997;
 var fav='';
 return '<a class="cover cover-v'+(h%4)+(large?' cover-lg':'')+'" href="'+esc(withLang('resource.html?id='+encodeURIComponent(r.id)))+'"><span class="cover-mono" aria-hidden="true">'+esc(r.icon)+'</span><span class="cover-meta"><span class="cover-name">'+esc(rName(r))+'</span><span class="cover-dom">'+fav+esc(d)+'</span></span><span class="cover-cat">'+esc(catTitle(r.category))+'</span></a>';
}
window.__pikertyCover=coverHTML;
function dlAccess(r){return (r.access||[]).filter(function(a){return a.type==='download'})}
function expiryBadge(r){
 if(!r.expires_at)return '';
 var td=shDate(0),soon=shDate(30);
 if(r.expires_at<td)return ' <span class="xbadge x-expired">'+L2('已过期','Expired')+' '+esc(fmtDate(r.expires_at))+'</span>';
 if(r.expires_at<=soon)return ' <span class="xbadge x-soon">'+L2('即将过期','Expiring soon')+' '+esc(fmtDate(r.expires_at))+'</span>';
 return '';
}
function card(r){
 var on=favs.indexOf(r.id)>-1;
 var main=r.resource_type==='local'?'<a href="'+esc(safeUrl(r.local_file))+'" download data-visit="'+esc(r.id)+'">'+t('download')+' <span class="arrow">↓</span></a>':r.resource_type==='tool'?'<a href="'+esc(withLang(safeUrl(r.official_url)))+'" data-visit="'+esc(r.id)+'">'+t('use_tool')+' <span class="arrow">→</span></a>':'<a href="'+esc(safeUrl(r.official_url))+'" target="_blank" rel="noopener noreferrer" data-visit="'+esc(r.id)+'">'+t('visit')+' <span class="arrow">↗</span></a>';
 var dl=dlAccess(r).filter(function(a){return /^https?:\/\//.test(a.url)}).map(function(a){return '<a href="'+esc(safeUrl(a.url))+'" target="_blank" rel="noopener noreferrer" data-visit="'+esc(r.id)+'">'+(isZh()?'官方下载':'Download')+' <span class="arrow">↓</span></a>'}).join('');
 return '<article class="card reveal'+(isExpired(r)?' card-expired':'')+'">'+coverHTML(r)+'<div class="row"><div class="icon" aria-hidden="true">'+esc(r.icon)+'</div><button class="fav'+(on?' on':'')+'" data-fav="'+esc(r.id)+'" aria-pressed="'+on+'" aria-label="'+esc(t('fav')+' '+rName(r))+'">'+(on?'★':'☆')+'</button></div><h3><a href="'+esc(withLang('resource.html?id='+encodeURIComponent(r.id)))+'">'+esc(rName(r))+'</a></h3><p>'+esc(rDesc(r))+'</p>'+(r.limited_offer?'<p class="offer-line"><strong>'+L2('谁能领：','Who: ')+'</strong>'+esc(r.eligibility)+'<br><strong>'+L2('何时截止：','Deadline: ')+'</strong>'+esc(r.expires_at?fmtDate(r.expires_at):L2('以官网为准','Per official site'))+'</p>':'')+'<div class="spacer"></div><div class="tags">'+r.tags.slice(0,3).map(function(x){return '#'+esc(enVal(x))}).join(' ')+'</div><div class="meta">'+esc(catTitle(r.category))+' <span class="ptag">'+esc(enVal(r.pricing))+'</span> <span class="vdate">'+esc(r.platform)+' · '+esc(fmtDate(r.updated_at))+'</span>'+expiryBadge(r)+(r.region?' <span class="ptag">'+esc(r.region)+'</span>':'')+(r.student_required?' <span class="ptag">'+L2('需学生身份','Student status')+'</span>':'')+'</div><div class="actions">'+main+dl+'<a href="'+esc(withLang('resource.html?id='+encodeURIComponent(r.id)))+'">'+t('details')+'</a></div></article>';
}
function bind(root){
 root.querySelectorAll('[data-fav]').forEach(function(b){b.onclick=function(){
  var id=b.dataset.fav,i=favs.indexOf(id);
  if(i>-1)favs.splice(i,1);else favs.push(id);saveFavs();
  var on=favs.indexOf(id)>-1;
  document.querySelectorAll('[data-fav="'+(window.CSS&&CSS.escape?CSS.escape(id):id.replace(/["\\]/g,''))+'"]').forEach(function(x){x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on));if(x.classList.contains('fav'))x.textContent=on?'★':'☆';else x.textContent=(on?'★ ':'☆ ')+(on?t('faved'):t('fav'))});
  if(cat==='favorites'&&window.__rerender)window.__rerender();
 }});
 root.querySelectorAll('[data-visit]').forEach(function(a){a.onclick=function(){try{var r=JSON.parse(localStorage.getItem('pikerty-recent')||'[]');r=[a.dataset.visit].concat(r.filter(function(x){return x!==a.dataset.visit})).slice(0,12);localStorage.setItem('pikerty-recent',JSON.stringify(r))}catch(e){}}});
}
/* home sections: 6 per row-block keeps last row balanced (3+3 / 2+2+2) */
document.querySelectorAll('[data-render]').forEach(function(el){
 var mode=el.dataset.render,list=[];
 if(mode==='featured')list=R.filter(function(r){return r.featured&&!isExpired(r)}).slice(0,6);
 else if(mode==='free')list=R.filter(function(r){return /免费/.test(r.pricing)}).slice(0,6);else if(mode==='latest')list=R.slice().sort(function(a,b){return (isExpired(a)?1:0)-(isExpired(b)?1:0)||b.updated_at.localeCompare(a.updated_at)||((b.featured?1:0)-(a.featured?1:0))}).slice(0,6);
 else if(mode==='expiring'){var soon=shDate(30),td=shDate(0);list=R.filter(function(r){return r.expires_at&&r.expires_at>=td&&r.expires_at<=soon}).sort(function(a,b){return a.expires_at.localeCompare(b.expires_at)}).slice(0,6);var ee=document.getElementById('expiringEmpty');if(ee)ee.hidden=list.length>0;}
 else if(mode==='offers'){list=R.filter(function(r){return r.limited_offer}).sort(function(a,b){return (isExpired(a)?1:0)-(isExpired(b)?1:0)||String(a.expires_at||'9999').localeCompare(String(b.expires_at||'9999'))}).slice(0,6);var oe=document.getElementById('offersEmpty');if(oe)oe.hidden=list.length>0;}
 else if(mode==='downloads')list=R.filter(function(r){return dlAccess(r).length}).slice(0,6);
 else if(mode.indexOf('cat:')===0){var cs=mode.slice(4).split(',');list=R.filter(function(r){return cs.indexOf(r.category)>-1}).slice(0,6);}
 el.innerHTML=list.map(card).join('');bind(el);
});
var cg=document.getElementById('catGrid');
if(cg){cg.innerHTML=(window.PIKERTY_CATEGORIES||[]).map(function(c){var n=R.filter(function(r){return r.category===c.id}).length;var href=c.id==='tools'?'tools.html':c.id+'.html';return '<a class="cat reveal" href="'+esc(withLang(href))+'"><strong>'+esc(catTitle(c.id))+'</strong><p>'+esc(catDesc(c.id))+'</p><span class="muted">'+t('count').replace('{n}',n)+' →</span></a>'}).join('');}
/* listing pages */
var grid=document.getElementById('grid');
if(grid){
 var search=document.getElementById('q'),chips=document.getElementById('chips'),empty=document.getElementById('empty'),count=document.getElementById('count'),activeTag='';
 if(params.get('q')&&search)search.value=params.get('q');
 var fbar=document.createElement('div');fbar.className='filterbar';
 function opts(vals,all){return '<option value="">'+all+'</option>'+vals.map(function(v){return '<option>'+esc(v)+'</option>'}).join('')}
 var prices=[],plats=[],regions=[];R.forEach(function(r){if(prices.indexOf(r.pricing)<0)prices.push(r.pricing);if(plats.indexOf(r.platform)<0)plats.push(r.platform);if(r.region&&regions.indexOf(r.region)<0)regions.push(r.region)});
 var catOpts=(cat==='all'||cat==='favorites')?'<select id="fCat" aria-label="Category"><option value="">'+(isZh()?'全部分类':'All categories')+'</option>'+(window.PIKERTY_CATEGORIES||[]).map(function(c){return '<option value="'+esc(c.id)+'">'+esc(catTitle(c.id))+'</option>'}).join('')+'</select>':'';
 fbar.innerHTML=catOpts+'<select id="fRegion" aria-label="Region">'+opts(regions,isZh()?'全部地区':'All regions')+'</select><select id="fStudent" aria-label="Student status"><option value="">'+(isZh()?'学生身份不限':'Any student status')+'</option><option value="yes">'+(isZh()?'需要学生/教育身份':'Student status required')+'</option><option value="no">'+(isZh()?'不要求学生身份':'No student status needed')+'</option></select><select id="fPrice" aria-label="Pricing">'+opts(prices,isZh()?'全部费用':'All pricing')+'</select><select id="fPlat" aria-label="Platform">'+opts(plats,isZh()?'全部平台':'All platforms')+'</select><select id="fType" aria-label="Type"><option value="">'+(isZh()?'全部类型':'All types')+'</option><option value="external">'+(isZh()?'外部资源':'External')+'</option><option value="tool">'+(isZh()?'站内工具':'Local tool')+'</option><option value="local">'+(isZh()?'站内下载':'Download')+'</option></select><select id="fGroup" aria-label="Price group"><option value="">'+(isZh()?'全部价格类型':'All price types')+'</option><option value="free">'+(isZh()?'完全免费/开源':'Fully free')+'</option><option value="freemium">'+(isZh()?'免费额度/试用':'Free tier/trial')+'</option><option value="student">'+(isZh()?'学生/教育优惠':'Student/education')+'</option><option value="paid">'+(isZh()?'付费':'Paid')+'</option></select><select id="fSort" aria-label="Sort"><option value="rec">'+(isZh()?'推荐':'Recommended')+'</option><option value="new">'+(isZh()?'最近更新':'Recently updated')+'</option><option value="name">'+(isZh()?'名称':'Name')+'</option><option value="freefirst">'+(isZh()?'免费优先':'Free first')+'</option><option value="az">A-Z</option></select><button class="mini" id="fClear" type="button">'+(isZh()?'清空筛选':'Clear filters')+'</button>';
 if(chips)chips.parentNode.insertBefore(fbar,chips);
 ['fCat','fRegion','fStudent','fPrice','fPlat','fType','fGroup','fSort'].forEach(function(id){var el=document.getElementById(id),v=params.get(id);if(el&&v)el.value=v});
 if(params.get('tag'))activeTag=params.get('tag');
 function render(){
  var q=(search?search.value:'').trim().toLowerCase();
  var list=R.filter(function(r){
   if(cat==='favorites'&&favs.indexOf(r.id)<0)return false;
   if(cat==='offers'&&!r.limited_offer)return false;
   if(cat!=='all'&&cat!=='favorites'&&cat!=='offers'&&r.category!==cat)return false;
   var fcat=document.getElementById('fCat');if(fcat&&fcat.value&&r.category!==fcat.value)return false;
   var freg=document.getElementById('fRegion');if(freg&&freg.value&&r.region!==freg.value)return false;
   var fstu=document.getElementById('fStudent');if(fstu&&fstu.value){if(fstu.value==='yes'&&!r.student_required)return false;if(fstu.value==='no'&&r.student_required)return false}
   if(activeTag&&r.tags.indexOf(activeTag)<0)return false;var fp=document.getElementById('fPrice'),fl=document.getElementById('fPlat'),ft=document.getElementById('fType');if(fp&&fp.value&&r.pricing!==fp.value)return false;if(fl&&fl.value&&r.platform!==fl.value)return false;if(ft&&ft.value&&r.resource_type!==ft.value)return false;var fg=document.getElementById('fGroup');if(fg&&fg.value){var pp=r.pricing||'',grp=/学生|教育/.test(pp)?'student':(pp==='完全免费'||pp==='开源')?'free':/免费/.test(pp)?'freemium':'paid';if(grp!==fg.value)return false}
   if(q){var hay=(r.name+' '+(r.name_en||'')+' '+r.description+' '+(r.description_en||'')+' '+catTitle(r.category)+' '+r.category+' '+(r.subcategory||'')+' '+(r.region||'')+' '+r.tags.join(' ')+' '+r.tags.map(enVal).join(' ')+' '+(r.audience||'')+' '+r.pricing+' '+domainOf(r)+' '+(r.official_url||'')+' '+(r.platform||'')+' '+(r.language||'')+' '+enVal(r.language||'')+' '+(r.eligibility||'')).toLowerCase();if(!q.split(/\s+/).every(function(tok){return hay.indexOf(tok)>-1}))return false;}
   return true;
  });
  var fs=document.getElementById('fSort');if(fs){if(fs.value==='new')list.sort(function(a,b){return b.updated_at.localeCompare(a.updated_at)});else if(fs.value==='name'||fs.value==='az')list.sort(function(a,b){return rName(a).localeCompare(rName(b))});else if(fs.value==='freefirst')list.sort(function(a,b){var fa=/^完全免费$|开源/.test(a.pricing)?0:/免费/.test(a.pricing)?1:2,fb=/^完全免费$|开源/.test(b.pricing)?0:/免费/.test(b.pricing)?1:2;return fa-fb||(b.featured?1:0)-(a.featured?1:0)});else list.sort(function(a,b){return (b.featured?1:0)-(a.featured?1:0)})}
  list.sort(function(a,b){return (isExpired(a)?1:0)-(isExpired(b)?1:0)});
  try{var u=new URL(location.href);[['q',q],['tag',activeTag]].forEach(function(kv){if(kv[1])u.searchParams.set(kv[0],kv[1]);else u.searchParams.delete(kv[0])});['fCat','fRegion','fStudent','fPrice','fPlat','fType','fGroup','fSort'].forEach(function(id){var el=document.getElementById(id);if(el&&el.value&&el.value!=='rec')u.searchParams.set(id,el.value);else u.searchParams.delete(id)});history.replaceState(null,'',u.toString())}catch(e){}
  if(count)count.textContent=t('count').replace('{n}',list.length);
  grid.innerHTML=list.map(card).join('');bind(grid);initReveal(grid);
  if(empty){
   if(list.length){empty.hidden=true;empty.innerHTML='';}
   else{
    empty.hidden=false;
    var scored=R.filter(function(r){return (cat==='all'||cat==='favorites'||r.category===cat||(cat==='offers'&&r.limited_offer))&&!isExpired(r)}).map(function(r){
     var s=0,hay=(r.name+' '+(r.name_en||'')+' '+r.description+' '+(r.description_en||'')+' '+r.tags.join(' ')+' '+(r.subcategory||'')+' '+domainOf(r)+' '+(r.platform||'')+' '+(r.language||'')+' '+(r.eligibility||'')).toLowerCase();
     q.split(/\s+/).filter(Boolean).forEach(function(tok){
      if(r.name.toLowerCase().indexOf(tok)>-1||(r.name_en||'').toLowerCase().indexOf(tok)>-1)s+=4;
      if(r.tags.join(' ').toLowerCase().indexOf(tok)>-1)s+=3;
      if(hay.indexOf(tok)>-1)s+=2;
      for(var i=0;i+1<tok.length;i++){if(hay.indexOf(tok.slice(i,i+2))>-1)s+=1;}
     });
     if(r.featured)s+=0.5;
     return{r:r,s:s};
    }).filter(function(o){return o.s>0.5}).sort(function(a,b){return b.s-a.s}).slice(0,6);
    if(!scored.length)scored=R.filter(function(r){return r.featured&&!isExpired(r)}).slice(0,6).map(function(r){return{r:r,s:0}});
    empty.innerHTML='<p>'+(isZh()?'没有找到完全匹配的资源。可以换个关键词，或看看这些相近推荐：':'No exact matches. Try another keyword, or see these similar picks:')+'</p><p><button class="mini" id="emptyClear" type="button">'+(isZh()?'清空搜索与筛选':'Clear search & filters')+'</button></p><div class="grid empty-grid">'+scored.map(function(o){return card(o.r)}).join('')+'</div>';
    bind(empty);initReveal(empty);
    var ec=document.getElementById('emptyClear');if(ec)ec.onclick=function(){var fc2=document.getElementById('fClear');if(fc2)fc2.click();};
   }
  }
 }
 window.__rerender=render;
 if(chips){
  var tags=[];R.forEach(function(r){if(cat==='all'||cat==='favorites'||r.category===cat||(cat==='offers'&&r.limited_offer))r.tags.forEach(function(x){if(tags.indexOf(x)<0)tags.push(x)})});
  chips.innerHTML='<button class="chip'+(activeTag?'':' active')+'" data-tag="">'+t('all_tags')+'</button>'+tags.slice(0,18).map(function(x){return '<button class="chip'+(x===activeTag?' active':'')+'" data-tag="'+esc(x)+'">'+esc(enVal(x))+'</button>'}).join('');
  chips.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){activeTag=b.dataset.tag;chips.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('active',x===b)});render()}});
 }
 if(search){var deb=null;search.addEventListener('input',function(){grid.setAttribute('aria-busy','true');clearTimeout(deb);deb=setTimeout(function(){render();grid.removeAttribute('aria-busy')},120)});}fbar.querySelectorAll('select').forEach(function(x){x.onchange=render});var fc=document.getElementById('fClear');if(fc)fc.onclick=function(){if(search)search.value='';activeTag='';fbar.querySelectorAll('select').forEach(function(x){x.selectedIndex=0});if(chips)chips.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('active',!x.dataset.tag)});render()};
 render();
}
/* detail */
var detail=document.getElementById('detail');
if(detail){
 var id=params.get('id'),r=R.find(function(x){return x.id===id});
 if(!r){detail.innerHTML='<div class="detail-hero"><h1>'+t('notfound')+'</h1><p class="sub">'+t('notfound_sub')+'</p><p class="detail-actions"><a class="btn" href="'+esc(withLang('resources.html'))+'">'+t('search_resources')+'</a></p></div>';}
 else{
  document.title=rName(r)+' — PIKERTY';
  if(meta)meta.content=rDesc(r);
  var on=favs.indexOf(r.id)>-1;
  var main=r.resource_type==='local'?'<a class="btn" href="'+esc(safeUrl(r.local_file))+'" download>'+t('download')+'</a>':r.resource_type==='tool'?'<a class="btn" href="'+esc(withLang(safeUrl(r.official_url)))+'">'+t('use_tool')+'</a>':'<a class="btn" href="'+esc(safeUrl(r.official_url))+'" target="_blank" rel="noopener noreferrer">'+t('visit')+' ↗</a>';
  var source=r.official_url?'<a href="'+esc(safeUrl(r.official_url))+'" target="_blank" rel="noopener noreferrer">'+esc(r.official_url)+'</a>':esc(r.local_file);
  detail.innerHTML=
  '<div class="detail-hero reveal">'+coverHTML(r,true)+'<div class="icon" aria-hidden="true">'+esc(r.icon)+'</div><p class="eyebrow">'+esc(catTitle(r.category))+' · '+esc(typeName(r))+'</p><h1>'+esc(rName(r))+'</h1><p class="sub">'+esc(rDesc(r))+'</p><div class="detail-actions">'+main+'<button class="btn ghost" data-fav="'+esc(r.id)+'" aria-pressed="'+on+'">'+(on?'★ '+t('faved'):'☆ '+t('fav'))+'</button></div></div>'+
  '<div class="detail-grid"><div class="detail-card reveal"><h2>'+t('overview')+'</h2><p>'+esc(rDesc(r))+'</p><h3>'+(isZh()?'核心价值':'Highlights')+'</h3><p>'+(r.highlights||r.tags).map(function(x){return esc(enVal(x))}).join(' · ')+'</p><h3>'+(isZh()?'适用人群':'Who it is for')+'</h3><p>'+esc(isZh()?r.audience:r.audience_en)+'</p><h3>'+(isZh()?'如何开始':'How to start')+'</h3><p>'+esc(isZh()?r.how_to_start:r.how_to_start_en)+'</p>'+(r.claim_steps?'<h3>'+L2('领取步骤','How to claim')+'</h3><p>'+esc(r.claim_steps)+'</p>':'')+'<h3>'+(isZh()?'访问方式':'Access')+'</h3><p class="detail-actions">'+(r.access||[]).map(function(a){var lab={website:isZh()?'官方网站':'Official site',webapp:isZh()?'在线使用':'Use online',download:isZh()?'官方下载':'Official download',docs:isZh()?'官方文档':'Docs',apply:isZh()?'官方申请':'Apply',catalog:isZh()?'课程/产品目录':'Catalog',local:isZh()?'立即使用':'Use now'}[a.type]||esc(a.type);var ext=/^https?:\/\//.test(a.url);return '<a class="btn ghost" href="'+esc(ext?safeUrl(a.url):withLang(safeUrl(a.url)))+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')+'>'+lab+'</a>'}).join('')+(function(){var m=/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/.exec(r.official_url||'');if(m)return '<a class="btn ghost" href="https://github.com/'+m[1]+'/'+m[2]+'/releases" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>';if(r.resource_type==='external'&&!dlAccess(r).length)return '<span class="muted">'+(isZh()?'在线使用 · 本站未收录官方桌面客户端下载':'Use online · no official desktop download listed here')+'</span>';return ''})()+'<button class="btn ghost" id="shareBtn">'+(isZh()?'分享':'Share')+'</button></p><h3>FAQ</h3><p><strong>'+(isZh()?'免费吗？':'Is it free?')+'</strong> '+esc(enVal(r.pricing))+' — '+t('disclaimer')+'</p><p><strong>'+(isZh()?'谁能用？':'Who can use it?')+'</strong> '+esc(enVal(r.eligibility))+'</p></div>'+
  '<div class="detail-card reveal"><h2>'+t('meta')+'</h2><dl class="meta-list">'+
  '<div><dt>'+t('pricing')+'</dt><dd>'+esc(enVal(r.pricing))+'</dd></div>'+
  '<div><dt>'+t('eligibility')+'</dt><dd>'+esc(enVal(r.eligibility))+'</dd></div>'+
  '<div><dt>'+t('source')+'</dt><dd>'+source+'</dd></div>'+
  '<div><dt>'+t('license')+'</dt><dd>'+esc(enVal(r.license))+'</dd></div>'+
  '<div><dt>'+t('lang_platform')+'</dt><dd>'+esc(enVal(r.language))+' / '+esc(r.platform)+'</dd></div>'+
  '<div><dt>'+t('cat_tags')+'</dt><dd>'+esc(catTitle(r.category))+' · '+r.tags.map(function(x){return esc(enVal(x))}).join(' · ')+'</dd></div>'+
  '<div><dt>'+L2('子类 / 地区','Subcategory / Region')+'</dt><dd>'+esc(r.subcategory||'—')+' · '+esc(r.region||'—')+'</dd></div>'+
  '<div><dt>'+L2('有效期 / 学生身份','Validity / Student')+'</dt><dd>'+(r.expires_at?esc(fmtDate(r.expires_at))+(isExpired(r)?' · '+L2('已过期','Expired'):''):L2('长期有效，以官网为准','Ongoing, per official site'))+' · '+(r.student_required?L2('需要学生/教育身份','Student/education status required'):L2('不要求学生身份','No student status required'))+'</dd></div>'+
  '<div><dt>'+t('verified')+'</dt><dd>'+esc(fmtDate(r.last_verified))+'</dd></div>'+
  '<div><dt>'+t('updated')+'</dt><dd>'+esc(fmtDate(r.updated_at))+'</dd></div>'+
  '<div><dt>'+t('res_id')+'</dt><dd>'+esc(r.id)+'</dd></div>'+
  '</dl></div></div>';
  bind(detail);var sb=document.getElementById('shareBtn');if(sb)sb.onclick=function(){var u=location.href;if(navigator.share)navigator.share({title:rName(r),url:u});else if(navigator.clipboard){navigator.clipboard.writeText(u);sb.textContent=isZh()?'已复制链接':'Link copied'}};
  var rel=document.getElementById('related');
  if(rel){var list=R.filter(function(x){return x.category===r.category&&x.id!==r.id}).slice(0,3);rel.innerHTML=list.map(card).join('');bind(rel);}
 }
}
/* about list */
var al=document.querySelector('[data-about-list]');
if(al)al.innerHTML=t('about_list').split('|').map(function(x){return '<li>'+esc(x)+'</li>'}).join('');
/* tools headings from resource names */
document.querySelectorAll('[data-tool-name]').forEach(function(el){var r=R.find(function(x){return x.id===el.dataset.toolName});if(r)el.textContent=rName(r)});
/* scroll reveal */
var revealIO=null;
function initReveal(root){
 var els=(root||document).querySelectorAll('.reveal:not(.in)');
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}
 document.documentElement.classList.add('js-reveal');
 var io=revealIO||(revealIO=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
   if(en.isIntersecting||en.boundingClientRect.top<0){
    var sibs=en.target.parentElement?Array.prototype.indexOf.call(en.target.parentElement.children,en.target):0;
    en.target.style.setProperty('--reveal-delay',Math.min(sibs%6,5)*60+'ms');
    en.target.classList.add('in');revealIO.unobserve(en.target);
   }
  });
 },{threshold:0,rootMargin:'0px 0px -6% 0px'}));
 els.forEach(function(e){if(e.getBoundingClientRect().height>window.innerHeight*1.4)e.classList.add('in');else io.observe(e)});
}
document.querySelectorAll('main section, .panel').forEach(function(s){if(!s.querySelector('.reveal'))s.classList.add('reveal')});
initReveal(document);
})();
/* v5.1 creator social links in footer (all pages) */
(function(){
 return; /* v15: footer reduced to one author line, social bar retired */
 var foot=document.querySelector('footer .foot');if(!foot||document.querySelector('.foot-social'))return;
 var L={'zh-CN':'关注创作者','zh-TW':'關注創作者',en:'Follow the creator',ja:'クリエイターをフォロー',ko:'크리에이터 팔로우',es:'Sigue al creador',pt:'Siga o criador',fr:'Suivre le créateur',de:'Ersteller folgen',ru:'Подписаться на автора',ar:'تابع المنشئ',hi:'निर्माता को फॉलो करें'};
 var lang=document.documentElement.lang||'zh-CN';
 var label=L[lang]||L.en;
 var icons={
  github:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.4L6.47 22H3.34l7.24-8.28L2.8 2h6.4l4.42 5.85L18.9 2Zm-1.1 18.1h1.73L7.28 3.8H5.42L17.8 20.1Z"/></svg>',
  telegram:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.4 19 19.1c-.22 1-.82 1.24-1.66.77l-4.6-3.39-2.22 2.13c-.25.25-.45.45-.93.45l.34-4.76 8.66-7.82c.38-.34-.08-.52-.58-.19L7.3 13.05 2.68 11.6c-1-.31-1.02-1 .21-1.48l18.06-6.96c.84-.31 1.57.2 1.3 1.24Z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85C2.42 3.92 3.94 2.38 7.15 2.27 8.42 2.21 8.8 2.2 12 2.2ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84Zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 3.99Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.45 18.63.07 12.07.07S.14 5.45.14 12.07c0 5.99 4.39 10.95 10.13 11.86v-8.39H7.22v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.52c-1.49 0-1.95.93-1.95 1.87v2.25h3.33l-.53 3.47h-2.8v8.39C19.61 23.02 24 18.06 24 12.07Z"/></svg>'
 };
 var links=[
  ['GitHub','https://github.com/Pikerty',icons.github],
  ['X','https://x.com/PikertyLvery',icons.x],
  ['Telegram','https://t.me/Alexwest_Pikerty',icons.telegram],
  ['Instagram','https://www.instagram.com/pikertylvery',icons.instagram],
  ['Facebook','https://www.facebook.com/profile.php?id=61595852169522',icons.facebook]
 ];
 var bar=document.createElement('div');bar.className='wrap foot-social';
 bar.innerHTML='<p><strong>'+label+'</strong>Pikerty</p><nav class="social-row" aria-label="'+label+'">'+
  links.map(function(l){return '<a href="'+l[1]+'" target="_blank" rel="noopener noreferrer" aria-label="'+l[0]+' — Pikerty">'+l[2]+'<span>'+l[0]+'</span><span class="arr" aria-hidden="true">↗</span></a>'}).join('')+'</nav>';
 foot.parentNode.appendChild(bar);
})();

/* v6.0 interaction layer: scroll-aware nav, current page, progress,
   back-to-top, animated menus/search scrim, page transitions.
   Transform/opacity only, rAF-throttled scroll, reduced-motion safe. */
(function(){
'use strict';
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
if(page===''||page==='/')page='index.html';
/* current nav state (resource detail counts as resources) */
var navPage=page==='resource.html'?'resources.html':page;
document.querySelectorAll('.top nav a').forEach(function(a){
 var href=(a.getAttribute('href')||'').split('?')[0].split('/').pop().toLowerCase();
 if(href===navPage)a.setAttribute('aria-current','page');
});
/* scroll progress + nav shrink + back-to-top, one rAF loop */
var top=document.querySelector('.top');
var bar=document.createElement('div');bar.className='scroll-progress';bar.setAttribute('aria-hidden','true');
document.body.appendChild(bar);
var toTop=document.createElement('button');toTop.type='button';toTop.className='to-top';
var topNames={'zh-CN':'回到顶部','zh-TW':'回到頂部',en:'Back to top',ja:'トップへ戻る',ko:'맨 위로',es:'Volver arriba',pt:'Voltar ao topo',fr:'Haut de page',de:'Nach oben',ru:'Наверх',ar:'العودة للأعلى',hi:'ऊपर जाएं'};
toTop.setAttribute('aria-label',topNames[document.documentElement.lang]||topNames.en);
toTop.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
document.body.appendChild(toTop);
toTop.onclick=function(){window.scrollTo({top:0,behavior:reduced?'auto':'smooth'})};
var ticking=false;
function onScroll(){
 ticking=false;
 var y=window.scrollY||0;
 if(top)top.classList.toggle('scrolled',y>8);
 var max=document.documentElement.scrollHeight-window.innerHeight;
 bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
 toTop.classList.toggle('show',y>640);
}
window.addEventListener('scroll',function(){
 if(!ticking){ticking=true;requestAnimationFrame(onScroll)}
},{passive:true});
window.addEventListener('resize',function(){
 if(!ticking){ticking=true;requestAnimationFrame(onScroll)}
},{passive:true});
onScroll();
/* language menu: chevron + animated open/close synced with existing toggle */
var langBtn=document.querySelector('.langbtn'),langMenu=document.querySelector('.langmenu');
if(langBtn&&langMenu){
 var chev=document.createElementNS('http://www.w3.org/2000/svg','svg');
 chev.setAttribute('class','chev');chev.setAttribute('width','11');chev.setAttribute('height','11');
 chev.setAttribute('viewBox','0 0 24 24');chev.setAttribute('fill','none');
 chev.setAttribute('stroke','currentColor');chev.setAttribute('stroke-width','2.2');
 chev.setAttribute('stroke-linecap','round');chev.setAttribute('aria-hidden','true');
 chev.innerHTML='<path d="M6 9l6 6 6-6"/>';
 langBtn.appendChild(chev);
 new MutationObserver(function(){
  var open=!langMenu.hidden;
  if(open){requestAnimationFrame(function(){langMenu.classList.add('open')})}
  else langMenu.classList.remove('open');
 }).observe(langMenu,{attributes:true,attributeFilter:['hidden']});
 langMenu.addEventListener('keydown',function(e){
  var items=Array.prototype.slice.call(langMenu.querySelectorAll('button'));
  var i=items.indexOf(document.activeElement);
  if(e.key==='ArrowDown'){e.preventDefault();(items[i+1]||items[0]).focus()}
  else if(e.key==='ArrowUp'){e.preventDefault();(items[i-1]||items[items.length-1]).focus()}
  else if(e.key==='Escape'){langMenu.hidden=true;langBtn.setAttribute('aria-expanded','false');langBtn.focus()}
 });
}
/* global search scrim + focus return */
var gs=document.querySelector('.globalsearch');
if(gs){
 var scrim=document.createElement('div');scrim.className='search-scrim';scrim.setAttribute('aria-hidden','true');
 document.body.appendChild(scrim);
 var headerSearch=document.querySelector('.top-actions a.iconbtn');
 scrim.onclick=function(){gs.classList.remove('open');if(headerSearch)headerSearch.focus({preventScroll:true})};
 new MutationObserver(function(){
  var open=gs.classList.contains('open');
  scrim.classList.toggle('open',open);
  if(!open&&document.activeElement&&gs.contains(document.activeElement)&&headerSearch)
   headerSearch.focus({preventScroll:true});
 }).observe(gs,{attributes:true,attributeFilter:['class']});
}
/* theme toggle: animate colours only during the switch */
document.addEventListener('click',function(e){
 if(e.target.closest&&e.target.closest('.themebtn')){
  document.documentElement.classList.add('theme-anim');
  setTimeout(function(){document.documentElement.classList.remove('theme-anim')},520);
 }
},true);
/* favorite pop feedback (delegated, covers re-rendered cards) */
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.fav');
 if(b&&!reduced){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
});
/* search submit: brief loading state, never blocks navigation */
document.querySelectorAll('form').forEach(function(f){
 f.addEventListener('submit',function(){
  var btn=f.querySelector('button[type="submit"],button:not([type])');
  if(btn&&btn.classList.contains('search-go')||btn&&f.closest('.globalsearch')){
   btn.setAttribute('aria-busy','true');
  }
 });
});
/* images: fade in after decode (aspect boxes prevent shift) */
document.querySelectorAll('img').forEach(function(img){
 if(img.complete&&img.naturalWidth>0)return;
 img.classList.add('img-loading');
 img.addEventListener('load',function(){img.classList.remove('img-loading')},{once:true});
 img.addEventListener('error',function(){img.classList.remove('img-loading')},{once:true});
});
/* internal page transition: short fade-out, then navigate.
   Skips modified clicks, new-tab, downloads, anchors, external. */
if(!reduced){
 document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href]');
  if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
  var href=a.getAttribute('href');
  if(!href||href.charAt(0)==='#'||/^(https?:|mailto:|tel:)/.test(href))return;
  if(href.indexOf('.html')<0)return;
  var dest=new URL(href,location.href);
  if(dest.pathname===location.pathname&&dest.search===location.search)return;
  if('onpageswap' in window)return; /* v21: native cross-document view transition */
  e.preventDefault();
  document.body.classList.add('leaving');
  setTimeout(function(){location.href=dest.toString()},185);
 });
 window.addEventListener('pageshow',function(){document.body.classList.remove('leaving')});
}
})();
/* PIKERTY 3.0 layer: discovery, library, compare, command palette */
(function(){
"use strict";
var R=window.PIKERTY_RESOURCES||[];
var lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('pikerty-lang')||'zh';
var zh=lang.indexOf('zh')===0;
function L(z,e){return zh?z:e}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function name(r){return zh?r.name:(r.name_en||r.name)}
function desc(r){return zh?r.description:(r.description_en||r.description)}
function byId(id){if(!R.length&&window.PIKERTY_RESOURCES)R=window.PIKERTY_RESOURCES;return R.find(function(r){return r.id===id})}
function domOf(r){try{return new URL(r.official_url).hostname.replace(/^www\./,'')}catch(e){return ''}}
function hayOf(r){return (r.name+' '+(r.name_en||'')+' '+r.description+' '+(r.description_en||'')+' '+r.category+' '+r.tags.join(' ')+' '+(r.audience||'')+' '+domOf(r)+' '+(r.official_url||'')+' '+(r.platform||'')+' '+(r.language||'')+' '+(r.eligibility||'')).toLowerCase()}
function expiredSH(r){var f=window.__pikertyShDate;return !!(r.expires_at&&r.expires_at<(f?f(0):new Date().toISOString().slice(0,10)))}
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k)||JSON.stringify(d));if(Array.isArray(d))return Array.isArray(v)?v:d;if(!v||typeof v!=='object'||Array.isArray(v))return d;var o={};Object.keys(v).forEach(function(key){if(Array.isArray(v[key]))o[key]=v[key].filter(function(x){return typeof x==='string'})});return o}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function priceGroup(r){var p=r.pricing||'';if(/学生|教育/.test(p))return'student';if(p==='完全免费'||p==='开源')return'free';if(/免费/.test(p))return'freemium';return'paid'}
/* v15: nav is static 5-item (AI/学习/福利/工具/更多), no appended entries */
/* compare + later buttons on cards (delegated enhancement) */
function enhance(root){
 (root||document).querySelectorAll('.card').forEach(function(c){
  if(c.dataset.p3)return;c.dataset.p3='1';
  var fav=c.querySelector('[data-fav]');if(!fav)return;var id=fav.dataset.fav;
  var act=c.querySelector('.actions');if(!act)return;
  var cmp=get('pikerty-compare',[]),later=get('pikerty-later',[]);
  var b=document.createElement('button');b.className='mini';b.dataset.compare=id;
  b.textContent=(cmp.indexOf(id)>-1?'✓ ':'')+L('比较','Compare');act.appendChild(b);
  var b2=document.createElement('button');b2.className='mini';b2.dataset.later=id;
  b2.textContent=(later.indexOf(id)>-1?'✓ ':'')+L('稍后','Later');act.appendChild(b2);
 });
}
var enhQueued=false;new MutationObserver(function(){if(enhQueued)return;enhQueued=true;requestAnimationFrame(function(){enhQueued=false;enhance(document)})}).observe(document.body,{childList:true,subtree:true});
enhance(document);
function tray(){
 var cmp=get('pikerty-compare',[]);var el=document.getElementById('cmpTray');
 if(!R.length&&window.PIKERTY_RESOURCES)R=window.PIKERTY_RESOURCES;
 if(cmp.length&&!R.length&&window.__pikertyLoadResources)window.__pikertyLoadResources(function(){tray()});
 if(!cmp.length){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='cmpTray';el.className='cmp-tray';document.body.appendChild(el)}
 el.innerHTML='<strong>'+L('比较','Compare')+' '+cmp.length+'/4</strong> '+cmp.map(function(id){var r=byId(id);return r?esc(name(r)):''}).join(' · ')+
 ' <button class="btn" id="cmpOpen">'+L('查看比较','View')+'</button> <button class="mini" id="cmpClear">'+L('清空','Clear')+'</button>';
 document.getElementById('cmpClear').onclick=function(){set('pikerty-compare',[]);tray();enhanceRefresh()};
 document.getElementById('cmpOpen').onclick=showCompare;
}
function enhanceRefresh(){document.querySelectorAll('.card').forEach(function(c){delete c.dataset.p3;c.querySelectorAll('[data-compare],[data-later]').forEach(function(x){x.remove()})});enhance(document)}
function showCompare(){
 var cmp=get('pikerty-compare',[]).map(byId).filter(Boolean);if(!cmp.length)return;
 var rows=[[L('分类','Category'),function(r){return r.category}],[L('费用','Pricing'),function(r){return r.pricing}],
 [L('适用人群','Audience'),function(r){return zh?r.audience:r.audience_en}],[L('资格/限制','Eligibility'),function(r){return r.eligibility}],
 [L('平台','Platform'),function(r){return r.platform}],[L('语言','Language'),function(r){return r.language}],
 [L('标签','Tags'),function(r){return r.tags.join(' · ')}],[L('最后验证','Verified'),function(r){return r.last_verified}],
 [L('官方入口','Official'),function(r){return r.official_url||r.local_file}]];
 var d=document.createElement('div');d.className='modal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML='<div class="modal-box"><button class="mini modal-x" aria-label="Close">×</button><h2>'+L('资源比较','Compare resources')+'</h2><div class="tablewrap"><table class="cmp-table"><thead><tr><th></th>'+cmp.map(function(r){return'<th><a href="resource.html?id='+encodeURIComponent(r.id)+'">'+esc(name(r))+'</a></th>'}).join('')+'</tr></thead><tbody>'+
 rows.map(function(row){return'<tr><th>'+esc(row[0])+'</th>'+cmp.map(function(r){var v=row[1](r)||'—';return'<td>'+(/^(https?:\/\/|tools\.html|downloads\/)/.test(v)?'<a href="'+esc(window.__pikertySafeUrl?window.__pikertySafeUrl(v):v)+'" target="_blank" rel="noopener noreferrer">'+esc(v)+'</a>':esc(v))+'</td>'}).join('')+'</tr>'}).join('')+
 '</tbody></table></div><p class="muted">'+L('费用与资格以官网为准。','Pricing and eligibility per official sites.')+'</p></div>';
 document.body.appendChild(d);
 d.querySelector('.modal-x').onclick=function(){d.remove()};
 d.onclick=function(e){if(e.target===d)d.remove()};
}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('[data-compare],[data-later]');if(!b)return;
 if(b.dataset.compare){var c=get('pikerty-compare',[]),i=c.indexOf(b.dataset.compare);
  if(i>-1)c.splice(i,1);else if(c.length>=4){alert(L('最多比较 4 个资源','Compare up to 4'));return}else c.push(b.dataset.compare);
  set('pikerty-compare',c);tray();enhanceRefresh();}
 if(b.dataset.later){var l=get('pikerty-later',[]),j=l.indexOf(b.dataset.later);
  if(j>-1)l.splice(j,1);else l.unshift(b.dataset.later);set('pikerty-later',l);enhanceRefresh();}
});
tray();
/* detail: alternatives by shared tags, report link */
var detail=document.getElementById('detail');
if(detail){
 var id=new URLSearchParams(location.search).get('id'),r=byId(id);
 if(r){
  var recent=get('pikerty-recent',[]);recent=[id].concat(recent.filter(function(x){return x!==id})).slice(0,24);set('pikerty-recent',recent);
  var alt=R.filter(function(x){return x.id!==id&&x.category===r.category})
   .map(function(x){return{x:x,s:x.tags.filter(function(t){return r.tags.indexOf(t)>-1}).length+(x.featured?0.5:0)}})
   .sort(function(a,b){return b.s-a.s}).slice(0,6).map(function(o){return o.x});
  var sec=document.createElement('section');sec.className='wrap';
  sec.innerHTML='<h2>'+L('同类替代 / 相关资源','Alternatives & related')+'</h2><p class="sub">'+L('按同分类与共同标签整理，非竞品背书；加入比较可并排核对费用与资格。','Grouped by category and shared tags; add to compare to check pricing side by side.')+'</p><div class="grid" id="altGrid"></div>'+
  '<p><a href="submit.html?report='+encodeURIComponent(id)+'">'+L('报告此资源问题（失效/价格变化）','Report a problem with this resource')+' →</a></p>';
  detail.parentNode.appendChild(sec);
  document.getElementById('altGrid').innerHTML=alt.map(miniCard).join('');enhance(sec);
 }
}
function miniCard(r){
 return '<article class="card">'+(window.__pikertyCover?window.__pikertyCover(r):'')+'<div class="row"><div class="icon">'+esc(r.icon)+'</div><button class="fav" data-fav="'+esc(r.id)+'" aria-label="fav">'+(get('pikerty-favs',[]).indexOf(r.id)>-1?'★':'☆')+'</button></div><h3><a href="resource.html?id='+encodeURIComponent(r.id)+'">'+esc(name(r))+'</a></h3><p>'+esc(desc(r))+'</p><div class="tags">'+r.tags.slice(0,3).map(function(t){return'#'+esc(t)}).join(' ')+'</div><div class="meta">'+esc(r.category)+' · '+esc(r.pricing)+(expiredSH(r)?' <span class="xbadge x-expired">'+L('已过期','Expired')+'</span>':'')+'</div><div class="actions"><a href="resource.html?id='+encodeURIComponent(r.id)+'">'+L('详情','Details')+'</a></div></article>';
}
/* fav toggle for dynamically added cards */
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('#altGrid [data-fav],#libGrid [data-fav],.disc-grid [data-fav]');if(!b)return;
 var f=get('pikerty-favs',[]),i=f.indexOf(b.dataset.fav);
 if(i>-1)f.splice(i,1);else f.push(b.dataset.fav);set('pikerty-favs',f);b.textContent=i>-1?'☆':'★';
});
/* command palette Ctrl/Cmd+K */
var palette=document.createElement('div');palette.className='palette';palette.hidden=true;
palette.innerHTML='<div class="palette-box" role="dialog" aria-modal="true" aria-label="Search"><input id="palIn" type="search" placeholder="'+L('搜索资源、分类、标签…','Search resources, categories, tags…')+'" autocomplete="off"><div id="palList" role="listbox"></div><p class="muted pal-hint">↑↓ '+L('选择','select')+' · Enter '+L('打开','open')+' · Esc '+L('关闭','close')+'</p></div>';
document.body.appendChild(palette);
var palIdx=0,palItems=[];
function palRender(q){
 if(!R.length&&window.PIKERTY_RESOURCES)R=window.PIKERTY_RESOURCES;
 q=(q||'').trim().toLowerCase();
 var hist=get('pikerty-search-history',[]);
 if(!q){
  palItems=[];
  document.getElementById('palList').innerHTML=
   (hist.length?'<p class="pal-sec">'+L('最近搜索','Recent searches')+'</p>'+hist.slice(0,5).map(function(h){return'<button class="pal-item" data-q="'+esc(h)+'">'+esc(h)+'</button>'}).join(''):'')+
   '<p class="pal-sec">'+L('编辑推荐搜索','Suggested searches')+'</p>'+['AI','免费课程','证书','学生福利','开源','JSON','编程'].map(function(h){return'<button class="pal-item" data-q="'+esc(h)+'">'+esc(h)+'</button>'}).join('');
 }else{
  var toks=q.split(/\s+/);
  if(!R.length&&window.PIKERTY_RESOURCES)R=window.PIKERTY_RESOURCES;
  palItems=R.filter(function(r){var hay=hayOf(r);
   return toks.every(function(t){return hay.indexOf(t)>-1})}).slice(0,9);
  document.getElementById('palList').innerHTML=palItems.length?palItems.map(function(r,i){
   return'<a class="pal-item'+(i===palIdx?' sel':'')+'" role="option" href="resource.html?id='+encodeURIComponent(r.id)+'"><strong>'+esc(name(r))+'</strong><span>'+esc(r.category)+' · '+esc(r.pricing)+' — '+esc(desc(r))+'</span></a>'}).join('')
   :(function(){var sim=R.filter(function(r){return !expiredSH(r)}).map(function(r){var s=0,hay=hayOf(r);q.split(/\s+/).filter(Boolean).forEach(function(tok){if(hay.indexOf(tok)>-1)s+=2;for(var i=0;i+1<tok.length;i++){if(hay.indexOf(tok.slice(i,i+2))>-1)s+=1}});if(r.featured)s+=0.5;return{r:r,s:s}}).filter(function(o){return o.s>0.5}).sort(function(a,b){return b.s-a.s}).slice(0,5);
     return '<p class="muted" style="padding:12px">'+L('没有完全匹配，相近推荐：','No exact matches — similar picks:')+'</p>'+sim.map(function(o){return'<a class="pal-item" role="option" href="resource.html?id='+encodeURIComponent(o.r.id)+'"><strong>'+esc(name(o.r))+'</strong><span>'+esc(o.r.category)+' · '+esc(o.r.pricing)+' — '+esc(desc(o.r))+'</span></a>'}).join('')})();
 }
 palette.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){document.getElementById('palIn').value=b.dataset.q;palIdx=0;palRender(b.dataset.q);document.getElementById('palIn').focus()}});
}
function openPalette(){palette.hidden=false;palIdx=0;var i=document.getElementById('palIn');i.value='';palRender('');setTimeout(function(){i.focus()},30);
 if(!R.length&&window.__pikertyLoadResources)window.__pikertyLoadResources(function(){if(!palette.hidden)palRender(i.value)})}
function closePalette(){palette.hidden=true}
document.addEventListener('keydown',function(e){
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();palette.hidden?openPalette():closePalette()}
 else if(!palette.hidden&&e.key==='Escape')closePalette();
 else if(!palette.hidden&&e.key==='ArrowDown'){e.preventDefault();palIdx=Math.min(palIdx+1,Math.max(palItems.length-1,0));palRender(document.getElementById('palIn').value)}
 else if(!palette.hidden&&e.key==='ArrowUp'){e.preventDefault();palIdx=Math.max(palIdx-1,0);palRender(document.getElementById('palIn').value)}
 else if(!palette.hidden&&e.key==='Enter'&&palItems[palIdx]){
  var q=document.getElementById('palIn').value.trim();
  if(q){var h=get('pikerty-search-history',[]);set('pikerty-search-history',[q].concat(h.filter(function(x){return x!==q})).slice(0,10))}
  location.href='resource.html?id='+encodeURIComponent(palItems[palIdx].id);}
});
document.getElementById('palIn').addEventListener('input',function(){palIdx=0;palRender(this.value)});
palette.addEventListener('click',function(e){if(e.target===palette)closePalette()});
var searchBtn=document.querySelector('.top-actions .iconbtn');
if(searchBtn){searchBtn.title='Ctrl+K';}
/* discover page */
var disc=document.getElementById('discoverRoot');
if(disc){
 function block(title,sub,list){return'<section class="wrap"><h2>'+esc(title)+'</h2><p class="sub">'+esc(sub)+'</p><div class="grid disc-grid">'+list.slice(0,6).map(miniCard).join('')+'</div></section>'}
 disc.innerHTML=
 '<section class="wrap pagehead"><p class="eyebrow">DISCOVER</p><h1>'+L('发现中心','Discover')+'</h1><p class="sub">'+L('以下为编辑精选与人工整理，不伪装社区热度；无真实访问数据时不编造热门榜。','Editorial picks, honestly labelled — no fabricated popularity data.')+'</p>'+
 '<p><button class="btn" id="randBtn">'+L('随机发现一个资源','Random resource')+'</button> <label class="muted"><input type="checkbox" id="randSkip" checked> '+L('排除最近浏览','Exclude recently viewed')+'</label></p><div id="randOut" class="grid disc-grid"></div></section>'+
 block(L('编辑精选','Editorial picks'),L('维护者精选的优质资源。','Hand-picked by the maintainer.'),R.filter(function(r){return r.featured}))+
 block(L('免费资源精选','Free picks'),L('完全免费或开源优先。','Fully free or open source first.'),R.filter(function(r){return priceGroup(r)==='free'}))+
 block(L('AI 工具精选','AI picks'),'',R.filter(function(r){return r.category==='ai'}))+
 block(L('学生福利精选','Student benefits'),'',R.filter(function(r){return r.category==='benefits'||priceGroup(r)==='student'}))+
 block(L('开发者工具精选','Developer picks'),'',R.filter(function(r){return r.category==='developer'}))+
 block(L('最新收录 / 最近更新','Latest updates'),'',R.slice().sort(function(a,b){return b.updated_at.localeCompare(a.updated_at)}));
 enhance(disc);
 document.getElementById('randBtn').onclick=function(){
  var pool=R.slice();
  if(document.getElementById('randSkip').checked){var rec=get('pikerty-recent',[]);pool=pool.filter(function(r){return rec.indexOf(r.id)<0})}
  var r=pool[Math.floor(Math.random()*pool.length)];
  document.getElementById('randOut').innerHTML=miniCard(r);enhance(disc);
 };
}
/* library page */
var lib=document.getElementById('libraryRoot');
if(lib){
 function renderLib(){
  var favs=get('pikerty-favs',[]),recent=get('pikerty-recent',[]),later=get('pikerty-later',[]),cols=get('pikerty-collections',{});
  function grid(ids){var l=ids.map(byId).filter(Boolean);return l.length?'<div class="grid" id="libGrid">'+l.map(miniCard).join('')+'</div>':'<p class="muted">'+L('暂无。','Empty.')+'</p>'}
  lib.innerHTML='<section class="wrap pagehead"><p class="eyebrow">MY LIBRARY</p><h1>'+L('我的资源库','My Library')+'</h1><p class="sub">'+L('无需登录，全部保存在本浏览器 localStorage；导出备份可迁移到其他设备。','No account needed; stored locally, export to migrate.')+'</p>'+
  '<p class="lib-actions"><button class="btn" id="expJson">'+L('导出备份 JSON','Export JSON')+'</button> <button class="btn ghost" id="expCsv">'+L('导出收藏 CSV','Export favorites CSV')+'</button> <label class="btn ghost">'+L('导入备份','Import')+'<input type="file" id="impFile" accept="application/json" hidden></label> <button class="btn ghost" id="clearRecent">'+L('清空最近浏览','Clear recent')+'</button></p>'+
  '<h2>'+L('我的收藏','Favorites')+' ('+favs.length+')</h2>'+grid(favs)+
  '<h2>'+L('稍后使用','Later')+' ('+later.length+')</h2>'+grid(later)+
  '<h2>'+L('最近浏览','Recently viewed')+'</h2>'+grid(recent)+
  '<h2>'+L('自定义收藏夹','Collections')+'</h2><p><input id="colName" placeholder="'+L('新收藏夹名称','New collection name')+'"> <button class="btn" id="colAdd">'+L('创建','Create')+'</button></p>'+
  Object.keys(cols).map(function(cn){
   return'<div class="colbox"><h3>'+esc(cn)+' ('+cols[cn].length+')</h3><p><select data-colsel="'+esc(cn)+'">'+favs.map(function(id){var r=byId(id);return r?'<option value="'+esc(id)+'">'+esc(name(r))+'</option>':''}).join('')+'</select> <button class="mini" data-coladd="'+esc(cn)+'">'+L('从收藏加入','Add from favorites')+'</button> <button class="mini" data-colrename="'+esc(cn)+'">'+L('重命名','Rename')+'</button> <button class="mini" data-coldel="'+esc(cn)+'">'+L('删除收藏夹','Delete')+'</button></p>'+grid(cols[cn])+'</div>'}).join('')+
  '</section>';
  enhance(lib);
  document.getElementById('expJson').onclick=function(){download('pikerty-library-backup.json',JSON.stringify({favs:favs,recent:recent,later:later,collections:cols,compare:get('pikerty-compare',[])},null,2),'application/json')};
  document.getElementById('expCsv').onclick=function(){
   var rows=[['id','name','category','pricing','official_url','last_verified']].concat(favs.map(byId).filter(Boolean).map(function(r){return[r.id,r.name,r.category,r.pricing,r.official_url,r.last_verified]}));
   download('pikerty-favorites.csv',rows.map(function(x){return x.map(function(v){return'"'+String(v||'').replace(/"/g,'""')+'"'}).join(',')}).join('\n'),'text/csv')};
  document.getElementById('clearRecent').onclick=function(){set('pikerty-recent',[]);renderLib()};
  document.getElementById('impFile').onchange=function(){
   var f=this.files[0];if(!f)return;f.text().then(function(t){try{var d=JSON.parse(t);
    function ids(a){return Array.isArray(a)?a.filter(function(x){return typeof x==='string'}).slice(0,500):null}var _f=ids(d.favs),_r=ids(d.recent),_l=ids(d.later);if(_f)set('pikerty-favs',_f);if(_r)set('pikerty-recent',_r);
    if(_l)set('pikerty-later',_l);if(d.collections&&typeof d.collections==='object'&&!Array.isArray(d.collections)){var cols={};Object.keys(d.collections).slice(0,100).forEach(function(k){var v=ids(d.collections[k]);if(v)cols[String(k).slice(0,80)]=v});set('pikerty-collections',cols)}
    renderLib();alert(L('导入完成','Imported'));}catch(e){alert(L('备份文件格式不正确','Invalid backup file'))}})};
  document.getElementById('colAdd').onclick=function(){
   var n=document.getElementById('colName').value.trim();if(!n)return;
   var c=get('pikerty-collections',{});if(!c[n])c[n]=[];set('pikerty-collections',c);renderLib()};
  lib.querySelectorAll('[data-coladd]').forEach(function(b){b.onclick=function(){
   var sel=lib.querySelector('[data-colsel="'+CSS.escape(b.dataset.coladd)+'"]');if(!sel||!sel.value)return;
   var c=get('pikerty-collections',{});if(c[b.dataset.coladd].indexOf(sel.value)<0)c[b.dataset.coladd].push(sel.value);
   set('pikerty-collections',c);renderLib()}});
  lib.querySelectorAll('[data-coldel]').forEach(function(b){b.onclick=function(){
   var c=get('pikerty-collections',{});delete c[b.dataset.coldel];set('pikerty-collections',c);renderLib()}});
  lib.querySelectorAll('[data-colrename]').forEach(function(b){b.onclick=function(){
   var n=prompt(L('新名称','New name'),b.dataset.colrename);if(!n||n===b.dataset.colrename)return;
   var c=get('pikerty-collections',{});c[n]=c[b.dataset.colrename];delete c[b.dataset.colrename];
   set('pikerty-collections',c);renderLib()}});
 }
 function download(fn,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=fn;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)}
 renderLib();
}
/* submit / report page */
var sub=document.getElementById('submitRoot');
if(sub){
 var reportId=new URLSearchParams(location.search).get('report')||'';
 var rr=byId(reportId);
 if(reportId&&!rr&&window.__pikertyLoadResources)window.__pikertyLoadResources(function(){
  var r2=byId(reportId),inp=sub.querySelector('input[name="res"]');
  if(r2&&inp&&!inp.value)inp.value=name(r2)+' ('+r2.id+')';});
 sub.innerHTML='<section class="wrap pagehead"><p class="eyebrow">SUBMIT</p><h1>'+L('提交资源 / 反馈问题','Submit / Report')+'</h1><p class="sub">'+L('提交进入 GitHub Issues 待审核，审核通过后才收录；不会未经审核直接进入资源库。','Submissions go to GitHub Issues for review before listing.')+'</p>'+
 '<h2>'+L('提交新资源','Submit a resource')+'</h2><form id="subForm" class="formgrid">'+
 '<label>'+L('资源名称','Name')+'*<input required name="name"></label><label>'+L('官方网站','Official URL')+'*<input required name="url" type="url" placeholder="https://"></label>'+
 '<label>'+L('分类','Category')+'<select name="cat">'+['ai','courses','certificates','benefits','software','browser','tools','utilities','research','news','developer'].map(function(c){return'<option>'+c+'</option>'}).join('')+'</select></label>'+
 '<label>'+L('价格模式','Pricing')+'<select name="pricing"><option>完全免费</option><option>免费+付费</option><option>免费学习，证书/考试付费</option><option>学生/教育免费</option><option>学生/教育优惠</option><option>付费</option><option>开源</option></select></label>'+
 '<label>'+L('适用平台','Platform')+'<input name="platform" value="Web"></label><label>'+L('标签（逗号分隔）','Tags')+'<input name="tags"></label>'+
 '<label class="wide">'+L('资源介绍','Description')+'*<textarea required name="desc" rows="3"></textarea></label>'+
 '<label class="wide">'+L('推荐理由','Why recommend')+'<textarea name="why" rows="2"></textarea></label>'+
 '<p><button class="btn" type="submit">'+L('生成 GitHub Issue 提交','Create GitHub issue')+' ↗</button></p></form>'+
 '<h2>'+L('报告问题','Report a problem')+'</h2><form id="repForm" class="formgrid">'+
 '<label>'+L('资源','Resource')+'<input name="res" value="'+esc(rr?name(rr)+' ('+rr.id+')':'')+'"></label>'+
 '<label>'+L('问题类型','Type')+'<select name="type"><option>'+L('网站失效','Broken link')+'</option><option>'+L('价格信息错误','Wrong pricing')+'</option><option>'+L('免费状态变化','Free status changed')+'</option><option>'+L('分类错误','Wrong category')+'</option><option>'+L('内容过期','Outdated')+'</option><option>'+L('其他','Other')+'</option></select></label>'+
 '<label class="wide">'+L('说明','Details')+'<textarea name="detail" rows="3"></textarea></label>'+
 '<p><button class="btn" type="submit">'+L('生成反馈 Issue','Create report issue')+' ↗</button></p></form></section>';
 function issue(title,body){window.open('https://github.com/Pikerty/Pikerty.github.io/issues/new?title='+encodeURIComponent(title)+'&body='+encodeURIComponent(body),'_blank','noopener')}
 document.getElementById('subForm').onsubmit=function(e){e.preventDefault();var f=new FormData(this);
  issue('[资源提交] '+f.get('name'),'## 资源提交（待审核）\n- 名称：'+f.get('name')+'\n- 官网：'+f.get('url')+'\n- 分类：'+f.get('cat')+'\n- 价格：'+f.get('pricing')+'\n- 平台：'+f.get('platform')+'\n- 标签：'+f.get('tags')+'\n\n## 介绍\n'+f.get('desc')+'\n\n## 推荐理由\n'+f.get('why')+'\n\n审核状态：待审核')};
 document.getElementById('repForm').onsubmit=function(e){e.preventDefault();var f=new FormData(this);
  issue('[问题反馈] '+(f.get('res')||'资源'),'## 问题反馈\n- 资源：'+f.get('res')+'\n- 类型：'+f.get('type')+'\n\n'+f.get('detail'))};
}
})();
/* v9.0 phase-3: hero hints/stats, random discover, grid-list toggle, section links */
(function(){
"use strict";
var R=window.PIKERTY_RESOURCES||[];
var lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('pikerty-lang')||'zh';
var zh=lang.indexOf('zh')===0;
function L(z,e){return zh?z:e}
/* hero stats from real data */
var hs=document.getElementById('heroStats');
if(hs&&R.length){
 var free=R.filter(function(r){return /免费|开源/.test(r.pricing)}).length;
 var cats=(window.PIKERTY_CATEGORIES||[]).length;
 hs.textContent=L(R.length+' 项资源 · '+cats+' 个分类 · '+free+' 项含免费额度 · 官方入口逐项核对',
   R.length+' resources · '+cats+' categories · '+free+' with a free tier · official links checked');
}
/* rotating search hints */
var heroInput=document.querySelector('.hero .searchbar input');
if(heroInput&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 var hints=zh?['搜索 AI 工具','查找免费课程','寻找开发者工具','发现学生福利','搜索免费证书','查找文献管理工具']
             :['Search AI tools','Find free courses','Find developer tools','Discover student benefits','Search free certificates'];
 var hi=0;
 setInterval(function(){
   if(document.activeElement===heroInput||heroInput.value)return;
   hi=(hi+1)%hints.length;heroInput.placeholder=hints[hi];
 },3200);
 heroInput.placeholder=hints[0];
}
/* random discover (excludes recently viewed when possible) */
var rb=document.getElementById('randomBtn');
if(rb&&R.length)rb.onclick=function(){
 var recent=[];try{recent=JSON.parse(localStorage.getItem('pikerty-recent')||'[]')}catch(e){}
 var pool=R.filter(function(r){return recent.indexOf(r.id)<0});
 if(!pool.length)pool=R;
 var pick=pool[Math.floor(Math.random()*pool.length)];
 location.href='resource.html?id='+encodeURIComponent(pick.id)+(lang?'&lang='+encodeURIComponent(lang):'');
};
/* section "view all" links */
document.querySelectorAll('h2[data-more]').forEach(function(h){
 var a=document.createElement('a');a.className='more';
 a.href=h.dataset.more+(lang?'?lang='+encodeURIComponent(lang):'');
 a.textContent=L('查看全部 →','View all →');h.appendChild(a);
});
/* grid / list toggle on listing pages, persisted */
var grid=document.getElementById('grid');
if(grid){
 var view='grid';try{view=localStorage.getItem('pikerty-view')||'grid'}catch(e){}
 var bar=document.createElement('div');bar.className='viewbar';
 bar.innerHTML='<button class="mini" data-view="grid" type="button">'+L('网格','Grid')+'</button> <button class="mini" data-view="list" type="button">'+L('列表','List')+'</button>';
 grid.parentNode.insertBefore(bar,grid);
 function apply(v){view=v;document.body.classList.toggle('view-list',v==='list');
   bar.querySelectorAll('[data-view]').forEach(function(b){
     b.classList.toggle('active',b.dataset.view===v);
     b.setAttribute('aria-pressed',String(b.dataset.view===v));});
   try{localStorage.setItem('pikerty-view',v)}catch(e){}}
 bar.querySelectorAll('[data-view]').forEach(function(b){b.onclick=function(){apply(b.dataset.view)}});
 apply(view==='list'?'list':'grid');
}
})();
/* v10.0 download center */
(function(){
 var el=document.getElementById('dlPage');if(!el)return;
 var R=window.PIKERTY_RESOURCES||[];
 var zh=(document.documentElement.lang||'').indexOf('zh')===0;
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function dl(r){return (r.access||[]).filter(function(a){return a.type==='download'})}
 function row(r){
  var btns=dl(r).map(function(a){var ext=/^https?:\/\//.test(a.url);return '<a class="btn" href="'+esc(window.__pikertySafeUrl?window.__pikertySafeUrl(a.url):a.url)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':' download')+'>'+(zh?'官方下载':'Official download')+' ↓</a>'}).join('');
  var m=/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/.exec(r.official_url||'');
  if(m)btns+='<a class="btn ghost" href="https://github.com/'+m[1]+'/'+m[2]+'" target="_blank" rel="noopener noreferrer">GitHub '+(zh?'仓库':'repo')+' ↗</a><a class="btn ghost" href="https://github.com/'+m[1]+'/'+m[2]+'/releases" target="_blank" rel="noopener noreferrer">Releases ↗</a>';
  if(r.official_url&&!/^https:\/\/github\.com\//.test(r.official_url))btns+='<a class="btn ghost" href="'+esc(window.__pikertySafeUrl?window.__pikertySafeUrl(r.official_url):r.official_url)+'" target="_blank" rel="noopener noreferrer">'+(zh?'官方网站':'Official site')+' ↗</a>';
  if(!dl(r).length)btns+='<span class="muted">'+(zh?'在线使用 · 本站未收录官方桌面客户端下载':'Use online · no official desktop download listed here')+'</span>';
  return '<article class="dl-row reveal"><div class="dl-main"><h3><a href="resource.html?id='+encodeURIComponent(r.id)+'">'+esc(r.name)+'</a></h3><p>'+esc(zh?r.description:(r.description_en||r.description))+'</p><p class="meta">'+esc(r.pricing)+' · '+esc(r.platform)+' · '+(zh?'核实 ':'Verified ')+esc(r.last_verified)+'</p></div><div class="dl-btns">'+btns+'</div></article>';
 }
 function render(q){
  q=(q||'').trim().toLowerCase();
  function hit(r){if(!q)return true;var dom='';try{dom=new URL(r.official_url).hostname}catch(e){}
   return (r.name+' '+(r.name_en||'')+' '+r.description+' '+r.category+' '+dom+' '+(r.official_url||'')+' '+(r.platform||'')+' '+(r.language||'')+' '+(r.eligibility||'')).toLowerCase().indexOf(q)>-1}
  var withDl=R.filter(function(r){return dl(r).length&&hit(r)});
  var soft=R.filter(function(r){return r.category==='software'&&!dl(r).length&&hit(r)});
  el.innerHTML='<h2>'+(zh?'官方下载':'Official downloads')+' ('+withDl.length+')</h2><p class="sub">'+(zh?'只链接官方下载页，不托管安装包；平台与版本以官网为准。':'Links go to official download pages only; platforms and versions follow each official site.')+'</p>'+(withDl.map(row).join('')||'<p class="muted">'+(zh?'没有匹配项。':'No matches.')+'</p>')
   +'<h2 style="margin-top:56px">'+(zh?'软件与在线使用':'Software & online use')+' ('+soft.length+')</h2><p class="sub">'+(zh?'以下为软件类资源，暂未收录官方下载入口时以在线使用/官网为准，不伪造下载按钮。':'Software resources; where no official download is listed, use online or via the official site.')+'</p>'+soft.map(row).join('');
  el.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')});
 }
 var inp=document.getElementById('dlq');
 if(inp){var deb2=null;inp.addEventListener('input',function(){clearTimeout(deb2);deb2=setTimeout(function(){render(inp.value)},100)})}
 render('');
})();

/* v11 haptic feedback (2026-12-24, branch): confirm actions vibrate where supported
   (Android Chrome), with a .pulse visual substitute everywhere (iOS Safari has no
   navigator.vibrate). Fully disabled under prefers-reduced-motion. Delegated, so
   re-rendered cards are covered; does not alter any existing handler's behaviour. */
(function(){
 var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced)return;
 function haptic(el,pattern){
  try{if(navigator.vibrate)navigator.vibrate(pattern)}catch(e){}
  if(el&&el.classList){el.classList.remove('pulse');void el.offsetWidth;el.classList.add('pulse');
   setTimeout(function(){el.classList.remove('pulse')},360)}
 }
 document.addEventListener('click',function(e){
  if(!e.target.closest)return;
  var fav=e.target.closest('[data-fav]');
  if(fav){haptic(fav,10);return}
  var mini=e.target.closest('[data-compare],[data-later]');
  if(mini){haptic(mini,10);return}
  var share=e.target.closest('#shareBtn');
  if(share){haptic(share,[12,40,12]);return}
  var cp=e.target.closest('button.mini');
  if(cp&&/复制|copy/i.test(cp.textContent||''))haptic(cp,[12,40,12]);
 });
 document.addEventListener('submit',function(e){
  var f=e.target;
  if(f&&(f.id==='subForm'||f.id==='repForm')){
   haptic(f.querySelector('button[type="submit"]'),[12,40,12]);
  }
 });
})();

/* v15.0 stage3: 5-item nav "more" menu + nav labels */
(function(){
"use strict";
var zh=(document.documentElement.lang||'').indexOf('zh')===0;
var labels={home:zh?'首页':'Home',categories:zh?'分类':'Categories',back:zh?'返回':'Back',ai:'AI',learn:zh?'学习':'Learn',benefits:zh?'福利':'Benefits',tools:zh?'工具':'Tools',more:zh?'更多':'More'};
document.querySelectorAll('[data-nav]').forEach(function(el){
 if(labels[el.dataset.nav])el.textContent=labels[el.dataset.nav];});
var menuNames={'life.html':['生活','Life'],'humanities.html':['人文','Humanities'],'finance.html':['金融','Finance'],
 'abroad.html':['出国','Abroad'],'certificates.html':['证书','Certificates'],'research.html':['科研学术','Research'],
 'developer.html':['开发者','Developer'],'software.html':['软件','Software'],'browser.html':['浏览器与扩展','Browser'],
 'utilities.html':['实用服务','Utilities'],'news.html':['新闻媒体','News'],
 'resources.html':['全部资源 · 发现','All resources · Discover'],'library.html':['我的资源库 · 收藏','My Library · Favorites'],
 'downloads.html':['下载中心','Downloads'],'submit.html':['提交资源 / 反馈','Submit / Report'],'about.html':['关于本站','About']};
var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
document.querySelectorAll('.moremenu a').forEach(function(a){
 var href=(a.getAttribute('href')||'').split('?')[0];
 if(menuNames[href])a.textContent=menuNames[href][zh?0:1];
 if(href===page)a.setAttribute('aria-current','page');});
var btn=document.querySelector('.morebtn'),menu=document.querySelector('.moremenu');
if(!btn||!menu)return;
if(menu.querySelector('[aria-current="page"]'))btn.classList.add('current');
function close(focus){menu.hidden=true;btn.setAttribute('aria-expanded','false');if(focus)btn.focus()}
btn.addEventListener('click',function(e){e.stopPropagation();
 var open=menu.hidden;menu.hidden=!open;btn.setAttribute('aria-expanded',String(open));
 if(open){var first=menu.querySelector('a');if(first)first.focus({preventScroll:true})}});
document.addEventListener('click',function(e){if(!menu.hidden&&!menu.contains(e.target))close(false)});
document.addEventListener('keydown',function(e){
 if(menu.hidden)return;
 var items=Array.prototype.slice.call(menu.querySelectorAll('a'));
 var i=items.indexOf(document.activeElement);
 if(e.key==='Escape'){close(true)}
 else if(e.key==='ArrowDown'){e.preventDefault();(items[i+1]||items[0]).focus()}
 else if(e.key==='ArrowUp'){e.preventDefault();(items[i-1]||items[items.length-1]).focus()}});
})();

/* v16.0 stage4: toast light提示 for fav/copy/share/submit (visual, all platforms) */
(function(){
"use strict";
var zh=(document.documentElement.lang||'').indexOf('zh')===0;
function L(z,e){return zh?z:e}
var box=null,timer=null;
function toast(msg){
 if(!box){box=document.createElement('div');box.className='toast';box.setAttribute('role','status');box.setAttribute('aria-live','polite');document.body.appendChild(box);}
 box.textContent=msg;
 box.classList.remove('show');void box.offsetWidth;box.classList.add('show');
 clearTimeout(timer);timer=setTimeout(function(){box.classList.remove('show')},2200);
}
window.__pikertyToast=toast;
document.addEventListener('click',function(e){
 if(!e.target.closest)return;
 var fav=e.target.closest('[data-fav]');
 if(fav){setTimeout(function(){var on=fav.classList.contains('on')||fav.textContent.indexOf('★')>-1;toast(on?L('已收藏，可在「我的资源库」查看','Saved to My Library'):L('已取消收藏','Removed from favorites'))},0);return}
 var later=e.target.closest('[data-later]');
 if(later){setTimeout(function(){toast(later.textContent.indexOf('✓')>-1?L('已加入稍后使用','Added to Later'):L('已移出稍后使用','Removed from Later'))},0);return}
 var cmp=e.target.closest('[data-compare]');
 if(cmp){setTimeout(function(){toast(cmp.textContent.indexOf('✓')>-1?L('已加入比较','Added to compare'):L('已移出比较','Removed from compare'))},0);return}
 var share=e.target.closest('#shareBtn');
 if(share){if(!navigator.share)toast(L('链接已复制','Link copied'));return}
 var cp=e.target.closest('button');
 if(cp&&/^(复制|copy)/i.test((cp.textContent||'').trim()))toast(L('已复制','Copied'));
});
document.addEventListener('submit',function(e){
 var f=e.target;
 if(f&&(f.id==='subForm'||f.id==='repForm'))toast(L('已生成提交链接，请在 GitHub 页面完成提交','Opening GitHub — finish the submission there'));
});
})();

/* v21.0 audit layer (2026-12-28): link-scheme hardening, navigation progress,
   hover prefetch, loading/empty/error/offline states, compare-modal Esc/focus.
   Additive only; no data or routing change. */
(function(){
"use strict";
var zh=(document.documentElement.lang||'').indexOf('zh')===0;
function L(z,e){return zh?z:e}
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* --- XSS defense-in-depth: esc() covers text/attrs, but not URL schemes.
   Neutralise javascript:/vbscript:/data:text/html hrefs (incl. control-char
   obfuscation) and enforce rel on target=_blank, for current + future nodes. */
function safeLink(a){
 var href=a.getAttribute('href');if(!href)return;
 var clean=href.replace(/[\u0000-\u0020\u007f]/g,'').toLowerCase();
 if(/^(javascript|vbscript):/.test(clean)||clean.indexOf('data:text/html')===0){
  a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.dataset.blocked='1';return;}
 if(a.target==='_blank'){
  var rel=(a.getAttribute('rel')||'').split(/\s+/).filter(Boolean);
  ['noopener','noreferrer'].forEach(function(t){if(rel.indexOf(t)<0)rel.push(t)});
  a.setAttribute('rel',rel.join(' '));}
}
function scanLinks(root){
 if(root.querySelectorAll)root.querySelectorAll('a[href]').forEach(safeLink);
 if(root.tagName==='A')safeLink(root);
}
scanLinks(document);
var linkQueued=false,pendingRoots=[];
new MutationObserver(function(muts){
 muts.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)pendingRoots.push(n)})});
 if(linkQueued||!pendingRoots.length)return;linkQueued=true;
 requestAnimationFrame(function(){linkQueued=false;pendingRoots.splice(0).forEach(scanLinks);markStates();});
}).observe(document.body,{childList:true,subtree:true});
/* --- empty / error state marking (visual panel via CSS classes) --- */
function markStates(){
 document.querySelectorAll('p.muted').forEach(function(p){
  if(/^(暂无。|Empty\.|没有匹配项。|No matches\.)$/.test((p.textContent||'').trim()))
   p.classList.add('state-empty');});
 var detail=document.getElementById('detail');
 if(detail&&detail.querySelector('h1')&&!detail.querySelector('.cover'))
  detail.classList.add('state-error');
}
markStates();
var empty=document.getElementById('empty');
if(empty)empty.setAttribute('role','status');
var count=document.getElementById('count');
if(count){count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');}
/* --- navigation loading bar for the JS fade path + cancelled-nav recovery.
   Where native view transitions run, the browser animates instead. --- */
var bar=document.createElement('div');bar.className='nav-progress';
bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
var navTimer=null;
document.addEventListener('click',function(){
 requestAnimationFrame(function(){
  if(!document.body.classList.contains('leaving'))return;
  bar.classList.add('on');
  clearTimeout(navTimer);
  navTimer=setTimeout(function(){ /* navigation cancelled / stalled: recover */
   document.body.classList.remove('leaving');bar.classList.remove('on');},4000);
 });
});
window.addEventListener('pageshow',function(){
 document.body.classList.remove('leaving');bar.classList.remove('on');clearTimeout(navTimer);});
/* --- hover/focus prefetch of internal pages (skips save-data / 2G) --- */
var conn=navigator.connection||{};
if(!conn.saveData&&!/^(slow-)?2g$/.test(conn.effectiveType||'')){
 var prefetched={};
 var prefetch=function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;
  var href=a.getAttribute('href');
  if(!href||href.indexOf('.html')<0||/^(https?:|mailto:|tel:|#)/.test(href))return;
  var url=new URL(href,location.href);
  if(url.origin!==location.origin||url.pathname===location.pathname)return;
  var key=url.pathname+url.search;if(prefetched[key])return;prefetched[key]=1;
  var link=document.createElement('link');link.rel='prefetch';link.href=url.toString();
  document.head.appendChild(link);
 };
 document.addEventListener('pointerover',prefetch,{passive:true});
 document.addEventListener('focusin',prefetch);
}
/* --- offline / online banner --- */
var banner=document.createElement('div');banner.className='state-banner';banner.hidden=true;
banner.setAttribute('role','alert');
banner.textContent=L('当前离线，页面内容可能不是最新；恢复网络后会自动更新提示。',
 'You are offline — content may be stale. This notice clears when you reconnect.');
document.body.appendChild(banner);
function netState(off){
 banner.hidden=!off;
 if(!off&&window.__pikertyToast&&banner.dataset.wasOff)window.__pikertyToast(L('网络已恢复','Back online'));
 banner.dataset.wasOff=off?'1':'';
}
window.addEventListener('offline',function(){netState(true)});
window.addEventListener('online',function(){netState(false)});
netState(!navigator.onLine);
/* --- compare modal: Esc to close, focus the close button on open --- */
document.addEventListener('keydown',function(e){
 if(e.key!=='Escape')return;
 var modal=document.querySelector('.modal');if(!modal)return;
 modal.remove();
 var back=document.getElementById('cmpOpen');if(back)back.focus({preventScroll:true});
});
new MutationObserver(function(){
 var x=document.querySelector('.modal .modal-x');
 if(x&&!x.dataset.focused){x.dataset.focused='1';x.focus({preventScroll:true});}
}).observe(document.body,{childList:true});
/* --- submit forms: busy state while the GitHub issue tab opens --- */
document.addEventListener('submit',function(e){
 var f=e.target;if(!f||(f.id!=='subForm'&&f.id!=='repForm'))return;
 var btn=f.querySelector('button[type="submit"]');if(!btn)return;
 btn.setAttribute('aria-busy','true');
 setTimeout(function(){btn.removeAttribute('aria-busy')},1400);
});
/* --- images (future-proof; site is currently image-free): lazy + error state --- */
document.querySelectorAll('img').forEach(function(img){
 if(!img.hasAttribute('loading'))img.loading='lazy';
 img.decoding='async';
 img.addEventListener('error',function(){img.classList.add('img-error')},{once:true});
});
/* --- one generic error toast per page (details stay in console) --- */
var errorShown=false;
window.addEventListener('error',function(e){
 if(errorShown||!e.message||!window.__pikertyToast)return;errorShown=true;
 window.__pikertyToast(L('页面有个小问题，刷新试试','Something went wrong — try refreshing'));
});

/* --- v24 navigation: back wiring (top + bottom tab bar) + tab labels --- */
(function(){
 var zh=(document.documentElement.lang||'').indexOf('zh')===0;
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 var tabLabels={back:['返回','Back'],home:['首页','Home'],resources:['资源','Resources'],
  tools:['工具','Tools'],benefits:['福利','Benefits'],mine:['我的','Library']};
 document.querySelectorAll('.tab[data-tab]').forEach(function(a){
  var l=tabLabels[a.dataset.tab];if(!l)return;
  var span=a.querySelector('span');if(span)span.textContent=l[zh?0:1];
  if(a.dataset.tab==='back'){
   a.setAttribute('aria-label',zh?'返回上一页':'Back');
   if(page==='index.html'||page==='')a.classList.add('dim');
  }
 });
 var topBack=document.querySelector('.top-back');
 if(topBack)topBack.setAttribute('aria-label',zh?'返回上一页':'Back');
 document.querySelectorAll('.js-back').forEach(function(a){
  a.addEventListener('click',function(e){
   e.preventDefault();
   if(page==='index.html'||page===''){window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
   var same=false;try{same=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(err){}
   if(history.length>1&&same)history.back();else location.href='index.html';
  });
 });
})();

/* --- v23 floating actions: share / top (back lives in v24 nav) on every page --- */
(function(){
 var bar=document.createElement('div');bar.className='fab-bar';bar.setAttribute('role','navigation');
 var zh=(document.documentElement.lang||'').indexOf('zh')===0;
 function mk(label,aria,fn){var b=document.createElement('button');b.type='button';b.className='fab';
  b.textContent=label;b.setAttribute('aria-label',aria);b.title=aria;b.onclick=fn;bar.appendChild(b);return b}
 var shareBtn=mk('↗',zh?'分享本页':'Share this page',function(){
  var u=location.href,title=document.title;
  if(navigator.share){navigator.share({title:title,url:u}).catch(function(){})}
  else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){
   shareBtn.textContent='✓';setTimeout(function(){shareBtn.textContent='↗'},1500)})}});
 mk('↑',zh?'回到顶部':'Back to top',function(){
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
 document.body.appendChild(bar);
})();
})();

/* v25 liquid glass tab bar: sliding capsule, drag-to-slide, sheen follows
   pointer; the bar itself never hides on scroll or click. */
(function(){
'use strict';
var bar=document.querySelector('.tabbar');if(!bar)return;
var inner=bar.querySelector('.tabbar-in');
var tabs=Array.prototype.slice.call(bar.querySelectorAll('.tab'));
if(!inner||!tabs.length)return;
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var pill=document.createElement('span');pill.className='tab-glass';
pill.setAttribute('aria-hidden','true');inner.insertBefore(pill,inner.firstChild);
var current=tabs.filter(function(t){return t.classList.contains('on')})[0]||tabs[1]||tabs[0];
function place(tab,stretch){
 if(!tab)return;
 var x=tab.offsetLeft,w=tab.offsetWidth;
 pill.style.width=w+'px';
 pill.style.transform='translateX('+x+'px) scaleX('+(stretch||1)+')';
 pill.classList.add('live');
}
function settle(){pill.classList.remove('drag');place(current,1)}
requestAnimationFrame(settle);
window.addEventListener('resize',settle,{passive:true});
window.addEventListener('orientationchange',function(){setTimeout(settle,80)},{passive:true});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(settle);
/* sheen follows pointer/finger across the glass */
bar.addEventListener('pointermove',function(e){
 var r=bar.getBoundingClientRect();
 bar.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
},{passive:true});
document.querySelectorAll('.top nav a,.morebtn,.top-back').forEach(function(a){
 a.addEventListener('pointermove',function(e){
  var r=a.getBoundingClientRect();
  a.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
 },{passive:true});
});
/* hover (fine pointers): capsule glides to hovered tab, returns on leave */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduced){
 tabs.forEach(function(t){t.addEventListener('pointerenter',function(){place(t,1.04)})});
 bar.addEventListener('pointerleave',settle);
}
/* press + drag across tabs: capsule stretches with velocity like liquid,
   release on a different tab navigates there; a plain tap keeps the
   normal link behaviour. */
bar.addEventListener('dragstart',function(e){e.preventDefault()});
var drag=null;
inner.addEventListener('pointerdown',function(e){
 var t=e.target.closest&&e.target.closest('.tab');if(!t)return;
 drag={x0:e.clientX,lastX:e.clientX,lastT:performance.now(),tab:t,moved:false};
 pill.classList.add('drag');place(t,1.06);
},{passive:true});
inner.addEventListener('pointermove',function(e){
 if(!drag)return;
 var dx=e.clientX-drag.x0;
 if(Math.abs(dx)>8)drag.moved=true;
 if(!drag.moved)return;
 var now=performance.now(),dt=Math.max(1,now-drag.lastT);
 var vel=(e.clientX-drag.lastX)/dt;drag.lastX=e.clientX;drag.lastT=now;
 var r=inner.getBoundingClientRect();
 var rel=Math.min(Math.max(e.clientX-r.left,0),r.width);
 var w=current.offsetWidth;
 var stretch=reduced?1:1+Math.min(.38,Math.abs(vel)*.16);
 pill.style.width=w+'px';
 pill.style.transform='translateX('+(rel-w/2)+'px) scaleX('+stretch+')';
 var hit=tabs.filter(function(t){return rel>=t.offsetLeft&&rel<t.offsetLeft+t.offsetWidth})[0];
 if(hit)drag.tab=hit;
},{passive:true});
function endDrag(e){
 if(!drag)return;
 var d=drag;drag=null;
 if(d.moved)inner.dataset.dragged='1';
 if(d.moved&&d.tab&&d.tab!==current&&!d.tab.classList.contains('js-back')){
  place(d.tab,1.05);
  setTimeout(function(){location.href=d.tab.href},reduced?0:170);
 }else if(d.moved&&d.tab&&d.tab.classList.contains('js-back')){
  settle();d.tab.click();
 }else settle();
}
inner.addEventListener('pointerup',endDrag,{passive:true});
inner.addEventListener('pointercancel',function(){drag=null;settle()},{passive:true});
/* suppress the click that follows a real drag so it cannot double-navigate */
inner.addEventListener('click',function(e){
 if(inner.dataset.dragged){e.preventDefault();e.stopPropagation();delete inner.dataset.dragged}
},true);
/* scroll: sheen drifts with scroll, bar stays put — never translates away */
var ticking=false;
window.addEventListener('scroll',function(){
 if(ticking||reduced)return;ticking=true;
 requestAnimationFrame(function(){
  ticking=false;
  var p=(window.scrollY%600)/600;
  bar.style.setProperty('--mx',(18+p*64)+'%');
 });
},{passive:true});
})();
