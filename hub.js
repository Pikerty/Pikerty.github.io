(function(){
'use strict';
var I=window.PIKERTY_I18N||{langs:['zh-CN'],ui:{},cat:{},enum:{}};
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
var h1=document.querySelector('[data-page-h1]');if(h1)h1.textContent=catTitle(cat);
var sub=document.querySelector('[data-page-sub]');if(sub)sub.textContent=catDesc(cat);
/* language selector */
(function(){
 var host=document.querySelector('.top-actions');if(!host)return;
 var wrap=document.createElement('div');wrap.className='langwrap';
 var names={};I.langs.forEach(function(l){names[l]=(I.ui[l]&&I.ui[l].lang_name)||l});
 wrap.innerHTML='<button class="langbtn" aria-haspopup="menu" aria-expanded="false" aria-label="Language"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg><span>'+esc(names[lang])+'</span></button><div class="langmenu" role="menu" hidden>'+I.langs.map(function(l){return '<button role="menuitemradio" aria-checked="'+(l===lang)+'" data-lang="'+l+'"><span>'+esc(names[l])+'</span><span class="check" aria-hidden="true">✓</span></button>'}).join('')+'</div>';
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
  heroForm.classList.add('search-morph');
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
var favs=[];try{favs=JSON.parse(localStorage.getItem('pikerty-favs')||'[]')}catch(e){}
function saveFavs(){try{localStorage.setItem('pikerty-favs',JSON.stringify(favs))}catch(e){}}
var R=window.PIKERTY_RESOURCES||[];
function card(r){
 var on=favs.indexOf(r.id)>-1;
 var main=r.resource_type==='local'?'<a href="'+esc(r.local_file)+'" download data-visit="'+r.id+'">'+t('download')+' <span class="arrow">↓</span></a>':r.resource_type==='tool'?'<a href="'+esc(withLang(r.official_url))+'" data-visit="'+r.id+'">'+t('use_tool')+' <span class="arrow">→</span></a>':'<a href="'+esc(r.official_url)+'" target="_blank" rel="noopener noreferrer" data-visit="'+r.id+'">'+t('visit')+' <span class="arrow">↗</span></a>';
 return '<article class="card reveal"><div class="row"><div class="icon" aria-hidden="true">'+esc(r.icon)+'</div><button class="fav'+(on?' on':'')+'" data-fav="'+r.id+'" aria-pressed="'+on+'" aria-label="'+esc(t('fav')+' '+rName(r))+'">'+(on?'★':'☆')+'</button></div><h3><a href="'+esc(withLang('resource.html?id='+encodeURIComponent(r.id)))+'">'+esc(rName(r))+'</a></h3><p>'+esc(rDesc(r))+'</p><div class="spacer"></div><div class="tags">'+r.tags.slice(0,3).map(function(x){return '#'+esc(enVal(x))}).join(' ')+'</div><div class="meta">'+esc(catTitle(r.category))+' · '+esc(enVal(r.pricing))+'</div><div class="actions">'+main+'<a href="'+esc(withLang('resource.html?id='+encodeURIComponent(r.id)))+'">'+t('details')+'</a></div></article>';
}
function bind(root){
 root.querySelectorAll('[data-fav]').forEach(function(b){b.onclick=function(){
  var id=b.dataset.fav,i=favs.indexOf(id);
  if(i>-1)favs.splice(i,1);else favs.push(id);saveFavs();
  var on=favs.indexOf(id)>-1;
  document.querySelectorAll('[data-fav="'+id+'"]').forEach(function(x){x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on));if(x.classList.contains('fav'))x.textContent=on?'★':'☆';else x.textContent=(on?'★ ':'☆ ')+(on?t('faved'):t('fav'))});
  if(cat==='favorites'&&window.__rerender)window.__rerender();
 }});
 root.querySelectorAll('[data-visit]').forEach(function(a){a.onclick=function(){try{var r=JSON.parse(localStorage.getItem('pikerty-recent')||'[]');r=[a.dataset.visit].concat(r.filter(function(x){return x!==a.dataset.visit})).slice(0,12);localStorage.setItem('pikerty-recent',JSON.stringify(r))}catch(e){}}});
}
/* home sections: 6 per row-block keeps last row balanced (3+3 / 2+2+2) */
document.querySelectorAll('[data-render]').forEach(function(el){
 var mode=el.dataset.render,list=[];
 if(mode==='featured')list=R.filter(function(r){return r.featured}).slice(0,6);
 else if(mode==='free')list=R.filter(function(r){return /免费/.test(r.pricing)}).slice(0,6);else if(mode==='latest')list=R.slice(-6).reverse();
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
 var prices=[],plats=[];R.forEach(function(r){if(prices.indexOf(r.pricing)<0)prices.push(r.pricing);if(plats.indexOf(r.platform)<0)plats.push(r.platform)});
 fbar.innerHTML='<select id="fPrice" aria-label="Pricing">'+opts(prices,isZh()?'全部费用':'All pricing')+'</select><select id="fPlat" aria-label="Platform">'+opts(plats,isZh()?'全部平台':'All platforms')+'</select><select id="fType" aria-label="Type"><option value="">'+(isZh()?'全部类型':'All types')+'</option><option value="external">'+(isZh()?'外部资源':'External')+'</option><option value="tool">'+(isZh()?'站内工具':'Local tool')+'</option><option value="local">'+(isZh()?'站内下载':'Download')+'</option></select><select id="fSort" aria-label="Sort"><option value="rec">'+(isZh()?'推荐':'Recommended')+'</option><option value="new">'+(isZh()?'最近更新':'Recently updated')+'</option><option value="name">'+(isZh()?'名称':'Name')+'</option></select>';
 if(chips)chips.parentNode.insertBefore(fbar,chips);
 function render(){
  var q=(search?search.value:'').trim().toLowerCase();
  var list=R.filter(function(r){
   if(cat==='favorites'&&favs.indexOf(r.id)<0)return false;
   if(cat!=='all'&&cat!=='favorites'&&r.category!==cat)return false;
   if(activeTag&&r.tags.indexOf(activeTag)<0)return false;var fp=document.getElementById('fPrice'),fl=document.getElementById('fPlat'),ft=document.getElementById('fType');if(fp&&fp.value&&r.pricing!==fp.value)return false;if(fl&&fl.value&&r.platform!==fl.value)return false;if(ft&&ft.value&&r.resource_type!==ft.value)return false;
   if(q){var hay=(r.name+' '+(r.name_en||'')+' '+r.description+' '+(r.description_en||'')+' '+catTitle(r.category)+' '+r.tags.join(' ')+' '+r.tags.map(enVal).join(' ')).toLowerCase();if(hay.indexOf(q)<0)return false;}
   return true;
  });
  var fs=document.getElementById('fSort');if(fs){if(fs.value==='new')list.sort(function(a,b){return b.updated_at.localeCompare(a.updated_at)});else if(fs.value==='name')list.sort(function(a,b){return rName(a).localeCompare(rName(b))});else list.sort(function(a,b){return (b.featured?1:0)-(a.featured?1:0)})}
  if(count)count.textContent=t('count').replace('{n}',list.length);
  if(empty)empty.hidden=list.length>0;
  grid.innerHTML=list.map(card).join('');bind(grid);initReveal(grid);
 }
 window.__rerender=render;
 if(chips){
  var tags=[];R.forEach(function(r){if(cat==='all'||cat==='favorites'||r.category===cat)r.tags.forEach(function(x){if(tags.indexOf(x)<0)tags.push(x)})});
  chips.innerHTML='<button class="chip active" data-tag="">'+t('all_tags')+'</button>'+tags.slice(0,18).map(function(x){return '<button class="chip" data-tag="'+esc(x)+'">'+esc(enVal(x))+'</button>'}).join('');
  chips.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){activeTag=b.dataset.tag;chips.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('active',x===b)});render()}});
 }
 if(search)search.addEventListener('input',render);fbar.querySelectorAll('select').forEach(function(x){x.onchange=render});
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
  var main=r.resource_type==='local'?'<a class="btn" href="'+esc(r.local_file)+'" download>'+t('download')+'</a>':r.resource_type==='tool'?'<a class="btn" href="'+esc(withLang(r.official_url))+'">'+t('use_tool')+'</a>':'<a class="btn" href="'+esc(r.official_url)+'" target="_blank" rel="noopener noreferrer">'+t('visit')+' ↗</a>';
  var source=r.official_url?'<a href="'+esc(r.official_url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.official_url)+'</a>':esc(r.local_file);
  detail.innerHTML=
  '<div class="detail-hero reveal"><div class="icon" aria-hidden="true">'+esc(r.icon)+'</div><p class="eyebrow">'+esc(catTitle(r.category))+' · '+esc(typeName(r))+'</p><h1>'+esc(rName(r))+'</h1><p class="sub">'+esc(rDesc(r))+'</p><div class="detail-actions">'+main+'<button class="btn ghost" data-fav="'+r.id+'" aria-pressed="'+on+'">'+(on?'★ '+t('faved'):'☆ '+t('fav'))+'</button></div></div>'+
  '<div class="detail-grid"><div class="detail-card reveal"><h2>'+t('overview')+'</h2><p>'+esc(rDesc(r))+'</p><h3>'+(isZh()?'核心价值':'Highlights')+'</h3><p>'+(r.highlights||r.tags).map(function(x){return esc(enVal(x))}).join(' · ')+'</p><h3>'+(isZh()?'适用人群':'Who it is for')+'</h3><p>'+esc(isZh()?r.audience:r.audience_en)+'</p><h3>'+(isZh()?'如何开始':'How to start')+'</h3><p>'+esc(isZh()?r.how_to_start:r.how_to_start_en)+'</p><h3>'+(isZh()?'访问方式':'Access')+'</h3><p class="detail-actions">'+(r.access||[]).map(function(a){var lab={website:isZh()?'官方网站':'Official site',webapp:isZh()?'在线使用':'Use online',download:isZh()?'官方下载':'Official download',docs:isZh()?'官方文档':'Docs',apply:isZh()?'官方申请':'Apply',catalog:isZh()?'课程/产品目录':'Catalog',local:isZh()?'立即使用':'Use now'}[a.type]||a.type;var ext=/^https?:/.test(a.url);return '<a class="btn ghost" href="'+esc(ext?a.url:withLang(a.url))+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')+'>'+lab+'</a>'}).join('')+'<button class="btn ghost" id="shareBtn">'+(isZh()?'分享':'Share')+'</button></p><h3>FAQ</h3><p><strong>'+(isZh()?'免费吗？':'Is it free?')+'</strong> '+esc(enVal(r.pricing))+' — '+t('disclaimer')+'</p><p><strong>'+(isZh()?'谁能用？':'Who can use it?')+'</strong> '+esc(enVal(r.eligibility))+'</p></div>'+
  '<div class="detail-card reveal"><h2>'+t('meta')+'</h2><dl class="meta-list">'+
  '<div><dt>'+t('pricing')+'</dt><dd>'+esc(enVal(r.pricing))+'</dd></div>'+
  '<div><dt>'+t('eligibility')+'</dt><dd>'+esc(enVal(r.eligibility))+'</dd></div>'+
  '<div><dt>'+t('source')+'</dt><dd>'+source+'</dd></div>'+
  '<div><dt>'+t('license')+'</dt><dd>'+esc(enVal(r.license))+'</dd></div>'+
  '<div><dt>'+t('lang_platform')+'</dt><dd>'+esc(enVal(r.language))+' / '+esc(r.platform)+'</dd></div>'+
  '<div><dt>'+t('cat_tags')+'</dt><dd>'+esc(catTitle(r.category))+' · '+r.tags.map(function(x){return esc(enVal(x))}).join(' · ')+'</dd></div>'+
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
function initReveal(root){
 var els=(root||document).querySelectorAll('.reveal:not(.in)');
 if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}
 document.documentElement.classList.add('js-reveal');
 var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
   if(en.isIntersecting){
    var sibs=en.target.parentElement?Array.prototype.indexOf.call(en.target.parentElement.children,en.target):0;
    en.target.style.setProperty('--reveal-delay',Math.min(sibs%3,2)*70+'ms');
    en.target.classList.add('in');io.unobserve(en.target);
   }
  });
 },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 els.forEach(function(e){io.observe(e)});
}
document.querySelectorAll('main section, .panel').forEach(function(s){if(!s.querySelector('.reveal'))s.classList.add('reveal')});
initReveal(document);
})();
/* v5.1 creator social links in footer (all pages) */
(function(){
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
  e.preventDefault();
  document.body.classList.add('leaving');
  setTimeout(function(){location.href=dest.toString()},185);
 });
 window.addEventListener('pageshow',function(){document.body.classList.remove('leaving')});
}
})();
