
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
/* QR code generator: byte mode, EC level M, versions 1-6, pure local JS */
function qrMatrix(text){
 var bytes=Array.from(new TextEncoder().encode(text));
 var TOT=[26,44,70,100,134,172],EC=[10,16,26,18,24,16],BLK=[1,1,1,2,2,4],
     AL=[[],[6,18],[6,22],[6,26],[6,30],[6,34]],REM=[0,7,7,7,7,7],v=0;
 for(var i=0;i<6;i++){if(bytes.length<=TOT[i]-EC[i]*BLK[i]-2){v=i+1;break}}
 if(!v)return null;
 var dataCap=TOT[v-1]-EC[v-1]*BLK[v-1],bits=[];
 function push(val,len){for(var i=len-1;i>=0;i--)bits.push((val>>>i)&1)}
 push(4,4);push(bytes.length,8);bytes.forEach(function(b){push(b,8)});
 for(var i=0;i<4&&bits.length<dataCap*8;i++)bits.push(0);
 while(bits.length%8)bits.push(0);
 var data=[];for(var i=0;i<bits.length;i+=8){var b=0;for(var j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
 for(var p=0;data.length<dataCap;p++)data.push(p%2?0x11:0xEC);
 /* GF(256) */
 var EXP=new Array(512),LOG=new Array(256),x=1;
 for(var i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11D}
 for(var i=255;i<512;i++)EXP[i]=EXP[i-255];
 function mul(a,b){return a&&b?EXP[LOG[a]+LOG[b]]:0}
 var ecLen=EC[v-1],gen=[1];
 for(var i=0;i<ecLen;i++){var ng=new Array(gen.length+1).fill(0);
   for(var j=0;j<gen.length;j++){ng[j]^=mul(gen[j],EXP[i]);ng[j+1]^=gen[j]}gen=ng}
 /* gen is ascending? build remainder directly with descending poly */
 var gpoly=[1];
 for(var i=0;i<ecLen;i++){var ng2=new Array(gpoly.length+1).fill(0);
   for(var j=0;j<gpoly.length;j++){ng2[j]^=gpoly[j];ng2[j+1]^=mul(gpoly[j],EXP[i])}gpoly=ng2}
 function rsEc(msg){var res=new Array(ecLen).fill(0);
   msg.forEach(function(b){var f=b^res.shift();res.push(0);
     for(var j=0;j<ecLen;j++)res[j]^=mul(gpoly[j+1],f)});return res}
 var nb=BLK[v-1],per=dataCap/nb,blocks=[],ecs=[];
 for(var i=0;i<nb;i++){var blk=data.slice(i*per,(i+1)*per);blocks.push(blk);ecs.push(rsEc(blk))}
 var cw=[];for(var i=0;i<per;i++)for(var j=0;j<nb;j++)cw.push(blocks[j][i]);
 for(var i=0;i<ecLen;i++)for(var j=0;j<nb;j++)cw.push(ecs[j][i]);
 var dbits=[];cw.forEach(function(b){push2(b)});function push2(b){for(var i=7;i>=0;i--)dbits.push((b>>>i)&1)}
 for(var i=0;i<REM[v-1];i++)dbits.push(0);
 /* matrix */
 var n=17+4*v,m=[],fn=[];
 for(var r=0;r<n;r++){m.push(new Array(n).fill(0));fn.push(new Array(n).fill(false))}
 function set(r,c,val){if(r>=0&&r<n&&c>=0&&c<n){m[r][c]=val;fn[r][c]=true}}
 function finder(r0,c0){for(var dr=-1;dr<=7;dr++)for(var dc=-1;dc<=7;dc++){
   var r=r0+dr,c=c0+dc;if(r<0||r>=n||c<0||c>=n)continue;
   var edge=(dr===0||dr===6||dc===0||dc===6),core=(dr>=2&&dr<=4&&dc>=2&&dc<=4);
   set(r,c,(edge||core)&&dr>=0&&dr<=6&&dc>=0&&dc<=6?1:0)}}
 finder(0,0);finder(0,n-7);finder(n-7,0);
 for(var i=8;i<n-8;i++){set(6,i,i%2?0:1);set(i,6,i%2?0:1)}
 AL[v-1].forEach(function(r){AL[v-1].forEach(function(c){
   if(fn[r][c])return;
   for(var dr=-2;dr<=2;dr++)for(var dc=-2;dc<=2;dc++)
     set(r+dr,c+dc,Math.max(Math.abs(dr),Math.abs(dc))!==1?1:0)})});
 set(n-8,8,1); /* dark module */
 for(var i=0;i<9;i++){if(!fn[8][i])set(8,i,0);if(!fn[i][8])set(i,8,0)}
 for(var i=0;i<8;i++){if(!fn[8][n-1-i])set(8,n-1-i,0);if(!fn[n-1-i][8])set(n-1-i,8,0)}
 /* data placement, mask 0 */
 var bi=0,up=true;
 for(var col=n-1;col>0;col-=2){if(col===6)col--;
   for(var k=0;k<n;k++){var r=up?n-1-k:k;
     for(var dc=0;dc<2;dc++){var c=col-dc;if(fn[r][c])continue;
       var bit=bi<dbits.length?dbits[bi++]:0;
       if((r+c)%2===0)bit^=1;m[r][c]=bit}}up=!up}
 /* format info: EC M = 00, mask 0 */
 var fdata=0,rem=fdata;
 for(var i=0;i<10;i++)rem=(rem<<1)^(((rem>>>9)&1)?0x537:0);
 var fmt=((fdata<<10)|rem)^0x5412;
 function fbit(i){return (fmt>>>i)&1}
 for(var i=0;i<=5;i++)set(8,i,fbit(14-i));
 set(8,7,fbit(8));set(8,8,fbit(7));set(7,8,fbit(6));
 for(var i=0;i<=5;i++)set(5-i,8,fbit(i));
 for(var i=0;i<7;i++)set(n-1-i,8,fbit(14-i));
 for(var i=0;i<8;i++)set(8,n-8+i,fbit(7-i));
 set(n-8,8,1);
 return m;
}
function genQr(){
 var text=$('qrIn').value.trim(),out=$('qrOut'),dl=$('qrDl');
 if(!text){out.textContent='输入文本或链接后生成。';dl.hidden=true;return}
 var m=qrMatrix(text);
 if(!m){out.textContent='内容太长（本地生成上限约 106 字节），请缩短链接。';dl.hidden=true;return}
 var n=m.length,scale=8,quiet=4,size=(n+quiet*2)*scale;
 var cv=document.createElement('canvas');cv.width=size;cv.height=size;
 var ctx=cv.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#000';
 for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(m[r][c])ctx.fillRect((c+quiet)*scale,(r+quiet)*scale,scale,scale);
 out.innerHTML='';cv.style.maxWidth='260px';cv.style.width='100%';cv.style.height='auto';
 cv.setAttribute('role','img');cv.setAttribute('aria-label','二维码：'+text);
 out.appendChild(cv);
 dl.href=cv.toDataURL('image/png');dl.hidden=false;
}
