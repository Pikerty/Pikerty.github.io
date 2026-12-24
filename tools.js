
function $(i){return document.getElementById(i)}function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmtJson(){try{$('jsonOut').textContent=JSON.stringify(JSON.parse($('jsonIn').value),null,2)}catch(e){$('jsonOut').textContent='JSON 无效：'+e.message}}
function minJson(){try{$('jsonOut').textContent=JSON.stringify(JSON.parse($('jsonIn').value))}catch(e){$('jsonOut').textContent='JSON 无效：'+e.message}}
$('mdIn').oninput=function(){var s=esc($('mdIn').value).replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,'<h2>$1</h2>').replace(/^# (.*)$/gm,'<h1>$1</h1>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[(.+?)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\n/g,'<br>');$('mdOut').innerHTML=s};
$('htmlIn').oninput=function(){$('htmlOut').srcdoc=$('htmlIn').value};
function grad(){var v='linear-gradient('+$('ga').value+'deg,'+$('g1').value+','+$('g2').value+')';$('gOut').style.background=v;$('gOut').textContent='background: '+v+';'}
['g1','g2','ga'].forEach(function(i){$(i).oninput=grad});grad();
$('imgIn').onchange=function(){var f=this.files[0];if(!f)return;var img=new Image();img.onload=function(){var c=document.createElement('canvas');c.width=img.width;c.height=img.height;c.getContext('2d').drawImage(img,0,0);c.toBlob(function(b){var a=$('imgDl');a.href=URL.createObjectURL(b);a.hidden=false;a.download='pikerty-image.'+$('imgFmt').value.split('/')[1];$('imgInfo').textContent='原图 '+(f.size/1024).toFixed(1)+' KB → 处理后 '+(b.size/1024).toFixed(1)+' KB'},$('imgFmt').value,$('imgQ').value/100)};img.src=URL.createObjectURL(f)};
$('pwIn').oninput=function(){var v=this.value,s=0;if(v.length>=8)s++;if(v.length>=12)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;$('pwOut').textContent=v?('强度：'+['很弱','弱','一般','较强','强','很强'][s]+'（'+s+'/5）'):'等待输入'};
function convTs(){var n=Number($('tsIn').value);if(!n){$('tsOut').textContent='请输入数字';return}if(Math.abs(n)<1e12)n*=1000;$('tsOut').textContent=new Date(n).toLocaleString('zh-CN')+'（'+new Date(n).toISOString()+'）'}
function nowTs(){$('tsOut').textContent='当前 Unix 秒：'+Math.floor(Date.now()/1000)}
function unit(){var v=Number($('unitIn').value),t=$('unitType').value,r=t==='km-mi'?v*0.621371:t==='kg-lb'?v*2.20462:v*9/5+32;$('unitOut').textContent=r.toFixed(4)}
$('unitIn').oninput=unit;$('unitType').onchange=unit;unit();
$('baseIn').oninput=function(){var n=parseInt(this.value,Number($('baseFrom').value));$('baseOut').textContent=isNaN(n)?'无效数字':'二进制 '+n.toString(2)+' · 八进制 '+n.toString(8)+' · 十进制 '+n+' · 十六进制 '+n.toString(16).toUpperCase()};
$('baseFrom').onchange=function(){$('baseIn').dispatchEvent(new Event('input'))};
function diff(){var a=$('diffA').value.split('\n'),b=$('diffB').value.split('\n'),o=[];for(var i=0;i<Math.max(a.length,b.length);i++){if(a[i]===b[i])o.push('  '+(a[i]||''));else{if(a[i]!==undefined)o.push('- '+a[i]);if(b[i]!==undefined)o.push('+ '+b[i])}}$('diffOut').textContent=o.join('\n')}
$('diffA').oninput=diff;$('diffB').oninput=diff;
$('countIn').oninput=function(){var v=this.value;$('countOut').textContent='字符 '+v.length+' · 非空白 '+(v.replace(/\s/g,'').length)+' · 行 '+(v?v.split('\n').length:0)+' · 英文词 '+(v.match(/[A-Za-z]+/g)||[]).length};
function regex(){try{var m=$('reText').value.match(new RegExp($('reIn').value,'g'));$('reOut').textContent=m?('匹配 '+m.length+' 处：'+m.join('、')):'无匹配'}catch(e){$('reOut').textContent='正则无效：'+e.message}}
$('reIn').oninput=regex;$('reText').oninput=regex;
function b64(enc){try{$('b64Out').textContent=enc?btoa(unescape(encodeURIComponent($('b64In').value))):decodeURIComponent(escape(atob($('b64In').value.trim())))}catch(e){$('b64Out').textContent='处理失败：'+e.message}}
function urlc(enc){try{$('urlOut').textContent=enc?encodeURIComponent($('urlIn').value):decodeURIComponent($('urlIn').value)}catch(e){$('urlOut').textContent='处理失败：'+e.message}}
function color(){var v=$('colorIn').value;$('colorOut').textContent=v.toUpperCase()+' · rgb('+parseInt(v.slice(1,3),16)+','+parseInt(v.slice(3,5),16)+','+parseInt(v.slice(5,7),16)+')';$('colorOut').style.background=v}
$('colorIn').oninput=color;color();
$('calcIn').oninput=function(){var v=this.value;if(!/^[0-9+\-*/().\s%]*$/.test(v)){$('calcOut').textContent='只支持数字与 + - * / ( ) %';return}try{$('calcOut').textContent=v?String(Function('return ('+v+')')()):''}catch(e){$('calcOut').textContent='表达式无效'}};

$('hashIn').oninput=async function(){var v=this.value;if(!v){$('hashOut').textContent='';return}var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));$('hashOut').textContent=Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')};

function genPw(){var len=Math.min(64,Math.max(8,Number($('pwLen').value)||16));var chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'+($('pwSym').checked?'!@#$%^&*()-_=+':'');var arr=new Uint32Array(len);crypto.getRandomValues(arr);$('pwGenOut').textContent=Array.from(arr).map(function(n){return chars[n%chars.length]}).join('')}
function caseConv(mode){var v=$('caseIn').value;var words=v.toLowerCase().split(/[^a-z0-9\u4e00-\u9fa5]+/).filter(Boolean);
 $('caseOut').textContent=mode==='upper'?v.toUpperCase():mode==='lower'?v.toLowerCase():mode==='title'?v.replace(/\b\w/g,function(c){return c.toUpperCase()}):mode==='camel'?words.map(function(w,i){return i?w.charAt(0).toUpperCase()+w.slice(1):w}).join(''):words.join('_')}
/* copy + clear for every tool output */
document.querySelectorAll('.tool').forEach(function(sec){
 var out=sec.querySelector('.out');if(!out)return;
 var bar=document.createElement('p');
 var cp=document.createElement('button');cp.className='mini';cp.textContent='复制结果';
 cp.onclick=function(){var t=out.innerText||out.textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='已复制';setTimeout(function(){cp.textContent='复制结果'},1500)})};
 var cl=document.createElement('button');cl.className='mini';cl.textContent='清空';
 cl.onclick=function(){sec.querySelectorAll('textarea,input[type="text"],input:not([type])').forEach(function(i){i.value='';i.dispatchEvent(new Event('input'))});if(out.tagName!=='DIV'||!out.querySelector('*'))out.textContent=''};
 bar.appendChild(cp);bar.appendChild(document.createTextNode(' '));bar.appendChild(cl);sec.appendChild(bar);
});
