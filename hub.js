(function(){
try{var t=localStorage.getItem('pikerty-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}
var cat=document.body.dataset.category||'all';
var grid=document.getElementById('grid'),search=document.getElementById('q'),chips=document.getElementById('chips'),empty=document.getElementById('empty'),count=document.getElementById('count');
var favs=[];try{favs=JSON.parse(localStorage.getItem('pikerty-favs')||'[]')}catch(e){}
var activeTag='';
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function catName(id){var c=(window.PIKERTY_CATEGORIES||[]).find(function(x){return x.id===id});return c?c.title:id}
function render(){
 var q=(search?search.value:'').trim().toLowerCase();
 var list=window.PIKERTY_RESOURCES.filter(function(r){
  if(cat==='favorites')return favs.indexOf(r.id)>-1;
  if(cat!=='all'&&r.category!==cat)return false;
  if(activeTag&&r.tags.indexOf(activeTag)<0)return false;
  if(q&&!(r.name+' '+r.description+' '+catName(r.category)+' '+r.tags.join(' ')).toLowerCase().includes(q))return false;
  return true;});
 if(count)count.textContent=list.length+' 个资源';
 if(empty)empty.hidden=list.length>0;
 grid.innerHTML=list.map(function(r){
  var on=favs.indexOf(r.id)>-1;
  return '<article class="card"><div class="row"><div class="icon" aria-hidden="true">'+esc(r.icon)+'</div><button class="fav'+(on?' on':'')+'" data-fav="'+r.id+'" aria-label="收藏 '+esc(r.name)+'">'+(on?'★':'☆')+'</button></div><h3>'+esc(r.name)+'</h3><p>'+esc(r.description)+'</p><div class="tags">'+r.tags.map(function(t){return '#'+esc(t)}).join(' ')+'</div><div class="meta">'+esc(catName(r.category))+' · '+esc(r.pricing)+' · '+esc(r.language)+'</div><a href="'+r.official_url+'" target="_blank" rel="noopener noreferrer" data-visit="'+r.id+'">访问官网 →</a></article>'}).join('');
 grid.querySelectorAll('[data-fav]').forEach(function(b){b.onclick=function(){var id=b.dataset.fav;var i=favs.indexOf(id);i>-1?favs.splice(i,1):favs.push(id);try{localStorage.setItem('pikerty-favs',JSON.stringify(favs))}catch(e){}render();}});
 grid.querySelectorAll('[data-visit]').forEach(function(a){a.onclick=function(){try{var r=JSON.parse(localStorage.getItem('pikerty-recent')||'[]');r=[a.dataset.visit].concat(r.filter(function(x){return x!==a.dataset.visit})).slice(0,12);localStorage.setItem('pikerty-recent',JSON.stringify(r))}catch(e){}}});
}
if(chips){var tags=[];window.PIKERTY_RESOURCES.forEach(function(r){if(cat==='all'||r.category===cat)r.tags.forEach(function(t){if(tags.indexOf(t)<0)tags.push(t)})});
 chips.innerHTML='<button class="chip active" data-tag="">全部标签</button>'+tags.slice(0,18).map(function(t){return '<button class="chip" data-tag="'+esc(t)+'">'+esc(t)+'</button>'}).join('');
 chips.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){activeTag=b.dataset.tag;chips.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('active',x===b)});render();}});}
if(search)search.addEventListener('input',render);
var tb=document.getElementById('themeBtn');if(tb)tb.onclick=function(){var n=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('pikerty-theme',n)}catch(e){}};
var params=new URLSearchParams(location.search);if(params.get('q')&&search)search.value=params.get('q');
render();
})();
