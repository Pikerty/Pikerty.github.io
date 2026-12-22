(function(){
try{var t=localStorage.getItem('pikerty-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}
var tb=document.getElementById('themeBtn');if(tb)tb.onclick=function(){var n=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('pikerty-theme',n)}catch(e){}};
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function catName(id){var c=(window.PIKERTY_CATEGORIES||[]).find(function(x){return x.id===id});return c?c.title:id}
var favs=[];try{favs=JSON.parse(localStorage.getItem('pikerty-favs')||'[]')}catch(e){}
function typeName(r){return r.resource_type==='tool'?'站内工具':r.resource_type==='local'?'站内资源':'外部资源'}
function card(r){var on=favs.indexOf(r.id)>-1;var main=r.resource_type==='local'?'<a href="'+esc(r.local_file)+'" download data-visit="'+r.id+'">下载资源 ↓</a>':r.resource_type==='tool'?'<a href="'+esc(r.official_url)+'" data-visit="'+r.id+'">站内使用 →</a>':'<a href="'+esc(r.official_url)+'" target="_blank" rel="noopener noreferrer" data-visit="'+r.id+'">访问官网 →</a>';
return '<article class="card"><div class="row"><div class="icon" aria-hidden="true">'+esc(r.icon)+'</div><button class="fav'+(on?' on':'')+'" data-fav="'+r.id+'" aria-label="收藏 '+esc(r.name)+'">'+(on?'★':'☆')+'</button></div><h3><a href="resource.html?id='+encodeURIComponent(r.id)+'">'+esc(r.name)+'</a></h3><p>'+esc(r.description)+'</p><div class="tags">'+r.tags.map(function(t){return '#'+esc(t)}).join(' ')+'</div><div class="meta">'+esc(catName(r.category))+' · '+typeName(r)+' · '+esc(r.pricing)+' · '+esc(r.language)+'</div><div class="actions">'+main+'<a href="resource.html?id='+encodeURIComponent(r.id)+'">详情</a></div></article>'}
function bind(root){root.querySelectorAll('[data-fav]').forEach(function(b){b.onclick=function(){var id=b.dataset.fav,i=favs.indexOf(id);i>-1?favs.splice(i,1):favs.push(id);try{localStorage.setItem('pikerty-favs',JSON.stringify(favs))}catch(e){}location.reload();}});root.querySelectorAll('[data-visit]').forEach(function(a){a.onclick=function(){try{var r=JSON.parse(localStorage.getItem('pikerty-recent')||'[]');r=[a.dataset.visit].concat(r.filter(function(x){return x!==a.dataset.visit})).slice(0,12);localStorage.setItem('pikerty-recent',JSON.stringify(r))}catch(e){}}});}
var R=window.PIKERTY_RESOURCES||[];
document.querySelectorAll('[data-render]').forEach(function(el){var mode=el.dataset.render,list=[];
 if(mode==='featured')list=R.filter(function(r){return r.featured}).slice(0,8);
 else if(mode==='latest')list=R.slice(-8).reverse();
 else if(mode.indexOf('cat:')===0){var cs=mode.slice(4).split(',');list=R.filter(function(r){return cs.indexOf(r.category)>-1}).slice(0,8);}
 el.innerHTML=list.map(card).join('');bind(el);});
var cg=document.getElementById('catGrid');if(cg){cg.innerHTML=window.PIKERTY_CATEGORIES.map(function(c){var n=R.filter(function(r){return r.category===c.id}).length;var href=c.id==='tools'?'tools.html':c.id+'.html';return '<a class="cat" href="'+href+'"><strong>'+esc(c.title)+'</strong><p>'+esc(c.desc)+'</p><span class="muted">'+n+' 个资源 →</span></a>'}).join('');}
var cat=document.body.dataset.category,grid=document.getElementById('grid');
if(grid){var search=document.getElementById('q'),chips=document.getElementById('chips'),empty=document.getElementById('empty'),count=document.getElementById('count'),activeTag='';
 var params=new URLSearchParams(location.search);if(params.get('q')&&search)search.value=params.get('q');
 function render(){var q=(search?search.value:'').trim().toLowerCase();var list=R.filter(function(r){if(cat==='favorites')return favs.indexOf(r.id)>-1;if(cat!=='all'&&r.category!==cat)return false;if(activeTag&&r.tags.indexOf(activeTag)<0)return false;if(q&&!(r.name+' '+r.description+' '+catName(r.category)+' '+r.tags.join(' ')).toLowerCase().includes(q))return false;return true;});
  if(count)count.textContent=list.length+' 个资源';if(empty)empty.hidden=list.length>0;grid.innerHTML=list.map(card).join('');bind(grid);}
 if(chips){var tags=[];R.forEach(function(r){if(cat==='all'||cat==='favorites'||r.category===cat)r.tags.forEach(function(t){if(tags.indexOf(t)<0)tags.push(t)})});
  chips.innerHTML='<button class="chip active" data-tag="">全部标签</button>'+tags.slice(0,18).map(function(t){return '<button class="chip" data-tag="'+esc(t)+'">'+esc(t)+'</button>'}).join('');
  chips.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){activeTag=b.dataset.tag;chips.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('active',x===b)});render();}});}
 if(search)search.addEventListener('input',render);render();}
var detail=document.getElementById('detail');
if(detail){var id=new URLSearchParams(location.search).get('id'),r=R.find(function(x){return x.id===id});
 if(!r){detail.innerHTML='<h1>资源未找到</h1><p class="sub">该资源不存在或已下架。</p><a class="btn" href="resources.html">搜索资源</a>';}
 else{document.title=r.name+' — PIKERTY 公益数字资源库';var on=favs.indexOf(r.id)>-1;
  var main=r.resource_type==='local'?'<a class="btn" href="'+esc(r.local_file)+'" download>下载资源</a>':r.resource_type==='tool'?'<a class="btn" href="'+esc(r.official_url)+'">站内使用</a>':'<a class="btn" href="'+esc(r.official_url)+'" target="_blank" rel="noopener noreferrer">访问官方网站</a>';
  detail.innerHTML='<p class="eyebrow">'+esc(catName(r.category))+' · '+typeName(r)+'</p><h1>'+esc(r.name)+'</h1><p class="sub">'+esc(r.description)+'</p><p>'+main+' <button class="btn ghost" data-fav="'+r.id+'">'+(on?'★ 已收藏':'☆ 收藏')+'</button></p><h2>README</h2><table><tr><th>资源 ID</th><td>'+esc(r.id)+'</td></tr><tr><th>分类 / 标签</th><td>'+esc(catName(r.category))+' / '+r.tags.map(esc).join('、')+'</td></tr><tr><th>来源</th><td>'+(r.official_url?esc(r.official_url):'本站托管：'+esc(r.local_file))+'</td></tr><tr><th>授权协议</th><td>'+esc(r.license)+'</td></tr><tr><th>费用</th><td>'+esc(r.pricing)+'</td></tr><tr><th>适用资格</th><td>'+esc(r.eligibility)+'</td></tr><tr><th>语言 / 平台</th><td>'+esc(r.language)+' / '+esc(r.platform)+'</td></tr><tr><th>最近核实 / 更新</th><td>'+esc(r.last_verified)+' / '+esc(r.updated_at)+'</td></tr></table><p class="muted">外部资源的费用、资格与可用性以官方网站最新说明为准。</p>';bind(detail);
  var rel=document.getElementById('related');var list=R.filter(function(x){return x.category===r.category&&x.id!==r.id}).slice(0,4);rel.innerHTML=list.map(card).join('');bind(rel);}}
})();