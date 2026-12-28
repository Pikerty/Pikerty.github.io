/* PIKERTY Toolbox v23 — unified tool registry + local-first engines.
   Local tools never upload input. Currency uses free public APIs with source/time labels. */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmt(n){if(!isFinite(n))return"—";if(n===0)return"0";var a=Math.abs(n);
 if(a>=1e15||a<1e-9)return n.toExponential(8).replace(/\.?0+e/,"e");
 return parseFloat(n.toPrecision(12)).toLocaleString("en-US",{maximumFractionDigits:10})}
function num(v){var n=Number(String(v).trim());return isFinite(n)?n:NaN}
function copyBtn(get){return '<button class="btn ghost tb-copy" type="button">复制结果</button>'}
function bindCopy(scope,get){var b=scope.querySelector(".tb-copy");if(b)b.onclick=function(){
 var t=get();if(!t)return;if(navigator.clipboard)navigator.clipboard.writeText(t);
 b.textContent="已复制";setTimeout(function(){b.textContent="复制结果"},1500)}}

/* ---------- Unit registry: factor to base unit ---------- */
function U(name,sym,f){return{name:name,sym:sym,f:f}}
var UNITS={
"长度":{base:"m",units:[U("千米","km",1e3),U("米","m",1),U("分米","dm",.1),U("厘米","cm",.01),U("毫米","mm",1e-3),U("微米","μm",1e-6),U("纳米","nm",1e-9),U("皮米","pm",1e-12),U("英寸","in",.0254),U("英尺","ft",.3048),U("码","yd",.9144),U("英里","mi",1609.344),U("海里","nmi",1852),U("密耳","mil",2.54e-5),U("英寻","fathom",1.8288),U("天文单位","AU",149597870700),U("光年","ly",9460730472580800),U("秒差距","pc",3.0856775814913673e16),U("埃","Å",1e-10)]},
"面积":{base:"m²",units:[U("平方毫米","mm²",1e-6),U("平方厘米","cm²",1e-4),U("平方米","m²",1),U("公顷","ha",1e4),U("平方千米","km²",1e6),U("亩","亩",2000/3),U("平方英寸","in²",6.4516e-4),U("平方英尺","ft²",.09290304),U("平方码","yd²",.83612736),U("英亩","acre",4046.8564224),U("平方英里","mi²",2589988.110336)]},
"体积/容量":{base:"L",units:[U("立方毫米","mm³",1e-6),U("立方厘米/毫升","cm³/mL",1e-3),U("升","L",1),U("立方米","m³",1e3),U("立方英寸","in³",.016387064),U("立方英尺","ft³",28.316846592),U("立方码","yd³",764.554857984),U("美制液量盎司","fl oz (US)",.0295735295625),U("英制液量盎司","fl oz (UK)",.0284130625),U("美制加仑","gal (US)",3.785411784),U("英制加仑","gal (UK)",4.54609),U("美制夸脱","qt (US)",.946352946),U("英制夸脱","qt (UK)",1.1365225),U("美制品脱","pt (US)",.473176473),U("英制品脱","pt (UK)",.56826125),U("美制杯","cup (US)",.2365882365),U("汤匙","tbsp",.01478676478125),U("茶匙","tsp",.00492892159375),U("石油桶","bbl (oil)",158.987294928)]},
"质量":{base:"kg",units:[U("微克","μg",1e-9),U("毫克","mg",1e-6),U("克","g",1e-3),U("千克","kg",1),U("公吨","t",1e3),U("英制长吨","long ton",1016.0469088),U("美制短吨","short ton",907.18474),U("磅","lb",.45359237),U("盎司","oz",.028349523125),U("金衡盎司","ozt",.0311034768),U("克拉","ct",2e-4),U("格令","gr",6.479891e-5),U("市斤","斤",.5),U("市两","两",.05),U("担(市)","担",50)]},
"温度":{base:"°C",temp:true,units:[U("摄氏度","°C",1),U("华氏度","°F",1),U("开尔文","K",1),U("兰氏度","°R",1)]},
"速度":{base:"m/s",units:[U("米/秒","m/s",1),U("千米/时","km/h",1/3.6),U("英里/时","mph",.44704),U("英尺/秒","ft/s",.3048),U("节","kn",1852/3600),U("马赫(海平面15°C)","Mach",340.3)]},
"时间":{base:"s",note:"月=平均月(年/12)，年=平均格里高利年365.2425天；自然月长度请用日期工具。",units:[U("纳秒","ns",1e-9),U("微秒","μs",1e-6),U("毫秒","ms",1e-3),U("秒","s",1),U("分钟","min",60),U("小时","h",3600),U("天","d",86400),U("周","wk",604800),U("平均月","mo",2629746),U("平均年","yr",31556952)]},
"压力":{base:"Pa",units:[U("帕斯卡","Pa",1),U("千帕","kPa",1e3),U("兆帕","MPa",1e6),U("巴","bar",1e5),U("毫巴","mbar",100),U("标准大气压","atm",101325),U("毫米汞柱","mmHg",133.322387415),U("托","Torr",101325/760),U("磅/平方英寸","psi",6894.757293168)]},
"能量":{base:"J",note:"卡路里为热化学卡 4.184 J；BTU 为国际蒸汽表 BTU。",units:[U("焦耳","J",1),U("千焦","kJ",1e3),U("兆焦","MJ",1e6),U("卡路里(热化学)","cal",4.184),U("千卡","kcal",4184),U("千瓦时","kWh",3.6e6),U("电子伏特","eV",1.602176634e-19),U("英热单位","BTU",1055.05585262),U("英尺磅","ft·lbf",1.3558179483314004)]},
"功率":{base:"W",units:[U("瓦","W",1),U("千瓦","kW",1e3),U("兆瓦","MW",1e6),U("吉瓦","GW",1e9),U("公制马力","PS",735.49875),U("英制马力","hp",745.6998715822702)]},
"数据容量":{base:"B",note:"KB/MB 为十进制 SI；KiB/MiB 为二进制 IEC。",units:[U("比特","bit",1/8),U("字节","B",1),U("千字节","KB",1e3),U("兆字节","MB",1e6),U("吉字节","GB",1e9),U("太字节","TB",1e12),U("拍字节","PB",1e15),U("艾字节","EB",1e18),U("KiB","KiB",1024),U("MiB","MiB",1048576),U("GiB","GiB",1073741824),U("TiB","TiB",1099511627776),U("PiB","PiB",1125899906842624)]},
"传输速率":{base:"bit/s",units:[U("bit/s","bit/s",1),U("Kbit/s","Kbit/s",1e3),U("Mbit/s (Mbps)","Mbit/s",1e6),U("Gbit/s","Gbit/s",1e9),U("Tbit/s","Tbit/s",1e12),U("Byte/s","B/s",8),U("KB/s","KB/s",8e3),U("MB/s","MB/s",8e6),U("GB/s","GB/s",8e9),U("MiB/s","MiB/s",8388608)]},
"频率":{base:"Hz",units:[U("赫兹","Hz",1),U("千赫","kHz",1e3),U("兆赫","MHz",1e6),U("吉赫","GHz",1e9),U("太赫","THz",1e12),U("转/分","rpm",1/60)]},
"电压":{base:"V",units:[U("毫伏","mV",1e-3),U("伏","V",1),U("千伏","kV",1e3)]},
"电流":{base:"A",units:[U("微安","μA",1e-6),U("毫安","mA",1e-3),U("安","A",1),U("千安","kA",1e3)]},
"电阻":{base:"Ω",units:[U("欧姆","Ω",1),U("千欧","kΩ",1e3),U("兆欧","MΩ",1e6)]},
"电容":{base:"F",units:[U("皮法","pF",1e-12),U("纳法","nF",1e-9),U("微法","μF",1e-6),U("毫法","mF",1e-3),U("法拉","F",1)]},
"电感":{base:"H",units:[U("微亨","μH",1e-6),U("毫亨","mH",1e-3),U("亨利","H",1)]},
"力":{base:"N",units:[U("牛顿","N",1),U("千牛","kN",1e3),U("磅力","lbf",4.4482216152605),U("千克力","kgf",9.80665)]},
"扭矩":{base:"N·m",units:[U("牛米","N·m",1),U("磅英尺","lbf·ft",1.3558179483314004),U("千克力米","kgf·m",9.80665)]},
"密度":{base:"kg/m³",units:[U("千克/立方米","kg/m³",1),U("克/立方厘米","g/cm³",1e3),U("克/升","g/L",1),U("磅/立方英尺","lb/ft³",16.01846337396)]},
"流量":{base:"m³/s",units:[U("升/分","L/min",1/60000),U("升/秒","L/s",1e-3),U("立方米/时","m³/h",1/3600),U("立方米/秒","m³/s",1),U("美制加仑/分","gpm",6.30901964e-5)]},
"照度":{base:"lx",units:[U("勒克斯","lx",1),U("英尺烛光","fc",10.76391041671)]},
"辐射剂量":{base:"Gy/Sv",note:"Gy 与 Sv 数值换算仅在辐射权重因子=1 时等价。",units:[U("戈瑞","Gy",1),U("毫戈瑞","mGy",1e-3),U("希沃特","Sv",1),U("毫希沃特","mSv",1e-3),U("雷姆","rem",.01)]},
"磁场":{base:"T",units:[U("特斯拉","T",1),U("毫特斯拉","mT",1e-3),U("高斯","G",1e-4)]},
"角度":{base:"°",units:[U("度","°",1),U("弧度","rad",180/Math.PI),U("角分","′",1/60),U("角秒","″",1/3600),U("圈","rev",360),U("百分度","gon",.9)]}
};
function tempToC(v,sym){return sym==="°C"?v:sym==="°F"?(v-32)*5/9:sym==="K"?v-273.15:(v-491.67)*5/9}
function cToTemp(c,sym){return sym==="°C"?c:sym==="°F"?c*9/5+32:sym==="K"?c+273.15:c*9/5+491.67}
function convertUnit(cat,v,fromSym,toSym){var c=UNITS[cat];if(!c)return NaN;
 var f=c.units.filter(function(u){return u.sym===fromSym})[0],
     t=c.units.filter(function(u){return u.sym===toSym})[0];
 if(!f||!t||!isFinite(v))return NaN;
 if(c.temp)return cToTemp(tempToC(v,fromSym),toSym);
 return v*f.f/t.f}
window.PIKERTY_UNITS=UNITS;window.PIKERTY_CONVERT=convertUnit;

/* ---------- Tool registry ---------- */
var TOOLS=[
{id:"tb-unit",cat:"换算",name:"全能单位换算",alias:"unit 长度 面积 体积 质量 温度 速度 压力 能量 数据",desc:"26 类单位任意双向换算，含英制/美制、天文、SI 与 IEC 数据单位。",render:renderUnit},
{id:"tb-currency",cat:"金融",name:"全球货币汇率转换",alias:"currency exchange 汇率 人民币 美元 日元",desc:"160+ 货币任意转换，免费公开数据源，标注来源与更新时间，可查历史走势。",render:renderCurrency},
{id:"tb-market",cat:"金融",name:"全球市场交易时间",alias:"stock market 股市 交易所 开盘 休市",desc:"主要交易所常规交易时段与当前状态估算（不含节假日）；行情价格需授权数据源，本站不伪造。",render:renderMarket},
{id:"tb-math",cat:"计算",name:"数学工具箱",alias:"gcd lcm prime factorial 百分比 比例 统计 排列组合",desc:"百分比、比例、最大公约数、质数、阶乘、排列组合、统计。",render:renderMath},
{id:"tb-finance",cat:"计算",name:"金融计算器",alias:"复利 贷款 月供 存款 roi",desc:"复利、单利、贷款月供与总利息；结果为数学测算，非投资建议。",render:renderFinance},
{id:"tb-physics",cat:"计算",name:"物理 / 电气计算",alias:"欧姆 动能 密度 波长 功率 电阻并联",desc:"欧姆定律、电功率、动能、密度、波长频率、电阻串并联。",render:renderPhysics},
{id:"tb-chem",cat:"计算",name:"化学工具",alias:"摩尔质量 浓度 稀释 ph 元素",desc:"摩尔质量（常见元素）、浓度、稀释、pH。",render:renderChem},
{id:"tb-text",cat:"文本",name:"文本处理 Pro",alias:"去重 排序 全角半角 替换 统计 字节",desc:"去重、排序、去空行、全角半角、批量替换、字符/词/字节统计。",render:renderText},
{id:"tb-encode",cat:"文本",name:"编码与生成",alias:"uuid unicode hex html entity 随机字符串",desc:"Unicode、Hex、HTML 实体编解码，UUID 与随机字符串本地生成。",render:renderEncode},
{id:"tb-time",cat:"时间",name:"全球时钟与时区",alias:"timezone world clock 时区 夏令时 日期差 工作日 倒计时",desc:"IANA 时区世界时钟、时区转换、日期间隔、工作日、倒计时。",render:renderTime},
{id:"tb-geo",cat:"地理天文",name:"地理坐标与距离",alias:"经纬度 距离 haversine dms 坐标",desc:"两点大圆距离、经纬度十进制与度分秒互转。",render:renderGeo},
{id:"tb-astro",cat:"地理天文",name:"月相与日出日落",alias:"moon phase sunrise sunset 月相 日出",desc:"按天文公式本地计算月相与日出日落（计算值，非实时观测）。",render:renderAstro},
{id:"tb-dev",cat:"开发者",name:"开发者工具 Pro",alias:"jwt cron http mime color rgb hsl",desc:"JWT 本地解码、Cron 解析、HTTP 状态码、MIME、颜色转换。敏感内容不上传。",render:renderDev},
{id:"tb-file",cat:"文本",name:"CSV ⇄ JSON",alias:"csv json 格式转换 文件",desc:"CSV 与 JSON 互转，浏览器本地处理。",render:renderFile}
];
var EXISTING=[["json","JSON 格式化"],["markdown","Markdown 预览"],["html","HTML 预览"],["gradient","渐变生成"],["image","图片格式/压缩"],["password","密码强度"],["timestamp","时间戳转换"],["base","进制转换"],["diff","文本对比"],["count","字数统计"],["regex","正则测试"],["base64","Base64"],["url","URL 编解码"],["color","颜色选择"],["calc","计算器"],["hash","SHA-256"],["qr","二维码生成器"],["pwgen","密码生成器"],["case","大小写转换"]];
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function mount(){
 var host=$("toolbox");if(!host)return;
 var cats=["全部"];TOOLS.forEach(function(t){if(cats.indexOf(t.cat)<0)cats.push(t.cat)});
 host.innerHTML='<div class="tb-head"><input id="tbSearch" type="search" placeholder="搜索工具：单位、汇率、时区、UUID…" aria-label="搜索工具">'
  +'<div class="tb-cats" role="tablist">'+cats.map(function(c,i){return '<button type="button" class="tb-chip'+(i?"":" on")+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>'}).join("")+'</div>'
  +'<p class="muted" id="tbRecent"></p></div><div class="tb-grid" id="tbGrid"></div><div id="tbPanel"></div>';
 var favs=ls("pikerty-tool-fav")||[],recent=ls("pikerty-tool-recent")||[];
 function drawRecent(){var r=$("tbRecent");if(!recent.length){r.textContent="";return}
  r.innerHTML="最近使用："+recent.slice(0,5).map(function(id){var t=TOOLS.filter(function(x){return x.id===id})[0];
   return t?'<a href="#'+id+'" data-open="'+id+'">'+esc(t.name)+'</a>':""}).join(" · ")}
 function draw(q,cat){
  q=(q||"").toLowerCase();
  var list=TOOLS.filter(function(t){return(cat==="全部"||t.cat===cat)&&
   (!q||(t.name+" "+t.alias+" "+t.desc+" "+t.cat).toLowerCase().indexOf(q)>=0)});
  var ex=(!q||"全部"===cat||cat==="全部")?EXISTING.filter(function(e){return!q||e[1].toLowerCase().indexOf(q)>=0}):[];
  $("tbGrid").innerHTML=(list.length||ex.length)?list.map(function(t){
   return '<article class="tb-card"><button type="button" class="tb-fav" data-fav="'+t.id+'" aria-label="收藏">'+(favs.indexOf(t.id)>=0?"★":"☆")+'</button>'
   +'<p class="tb-cat">'+esc(t.cat)+'</p><h3><a href="#'+t.id+'" data-open="'+t.id+'">'+esc(t.name)+'</a></h3><p>'+esc(t.desc)+'</p></article>'}).join("")
   +ex.map(function(e){return '<article class="tb-card"><p class="tb-cat">已有工具</p><h3><a href="#'+e[0]+'">'+esc(e[1])+'</a></h3><p>站内本地处理，点开直达下方工具区。</p></article>'}).join("")
   :'<p class="out">没有匹配工具，换个关键词。</p>';
  host.querySelectorAll("[data-fav]").forEach(function(b){b.onclick=function(){
   var id=b.dataset.fav,i=favs.indexOf(id);i>=0?favs.splice(i,1):favs.push(id);
   ls("pikerty-tool-fav",favs);draw($("tbSearch").value,curCat)}});
  host.querySelectorAll("[data-open]").forEach(function(a){a.onclick=function(ev){ev.preventDefault();open(a.dataset.open)}});
 }
 var curCat="全部";
 host.querySelectorAll(".tb-chip").forEach(function(ch){ch.onclick=function(){
  host.querySelectorAll(".tb-chip").forEach(function(x){x.classList.remove("on")});
  ch.classList.add("on");curCat=ch.dataset.cat;draw($("tbSearch").value,curCat)}});
 $("tbSearch").addEventListener("input",function(){draw(this.value,curCat)});
 function open(id){var t=TOOLS.filter(function(x){return x.id===id})[0];if(!t)return;
  recent=[id].concat(recent.filter(function(x){return x!==id})).slice(0,8);ls("pikerty-tool-recent",recent);drawRecent();
  var p=$("tbPanel");p.innerHTML='<section class="tool tb-tool" id="'+id+'"><h2>'+esc(t.name)+'</h2><p class="muted">'+esc(t.desc)+'</p><div class="tb-body"></div></section>';
  t.render(p.querySelector(".tb-body"));
  p.scrollIntoView({behavior:"smooth",block:"start"});
  try{history.replaceState(null,"","#"+id)}catch(e){}}
 draw("","全部");drawRecent();
 var h=location.hash.replace("#","");if(TOOLS.some(function(t){return t.id===h}))open(h);
}

function renderUnit(el){
 var cats=Object.keys(UNITS);
 el.innerHTML='<div class="tb-row"><select id="uCat" aria-label="类别">'+cats.map(function(c){return '<option>'+c+'</option>'}).join("")+'</select></div>'
 +'<div class="tb-row"><input id="uVal" inputmode="decimal" value="1" aria-label="数值"><select id="uFrom" aria-label="从"></select>'
 +'<button class="btn ghost" id="uSwap" type="button">⇄ 交换</button><select id="uTo" aria-label="到"></select></div>'
 +'<p class="out" id="uOut" aria-live="polite"></p><p class="muted" id="uNote"></p>'+copyBtn();
 function fill(){var c=UNITS[$("uCat").value];
  var opts=c.units.map(function(u){return '<option value="'+esc(u.sym)+'">'+esc(u.name)+" ("+esc(u.sym)+")</option>"}).join("");
  $("uFrom").innerHTML=opts;$("uTo").innerHTML=opts;
  $("uTo").selectedIndex=Math.min(1,c.units.length-1);
  $("uNote").textContent=c.note||"";calc()}
 function calc(){var v=num($("uVal").value),out=$("uOut");
  if(!isFinite(v)){out.textContent="请输入有效数字（支持小数、负数、科学计数法，如 1.5e3）。";return}
  var r=convertUnit($("uCat").value,v,$("uFrom").value,$("uTo").value);
  out.textContent=fmt(v)+" "+$("uFrom").value+" = "+fmt(r)+" "+$("uTo").value}
 ["uVal","uFrom","uTo"].forEach(function(id){$(id).addEventListener("input",calc);$(id).addEventListener("change",calc)});
 $("uCat").addEventListener("change",fill);
 $("uSwap").onclick=function(){var a=$("uFrom").value;$("uFrom").value=$("uTo").value;$("uTo").value=a;calc()};
 bindCopy(el,function(){return $("uOut").textContent});fill();
}
var CUR_NAMES={CNY:"人民币",USD:"美元",EUR:"欧元",GBP:"英镑",JPY:"日元",KRW:"韩元",HKD:"港币",TWD:"新台币",SGD:"新加坡元",MYR:"林吉特",THB:"泰铢",VND:"越南盾",IDR:"印尼盾",PHP:"菲律宾比索",INR:"印度卢比",AUD:"澳元",NZD:"新西兰元",CAD:"加拿大元",CHF:"瑞士法郎",SEK:"瑞典克朗",NOK:"挪威克朗",DKK:"丹麦克朗",PLN:"兹罗提",TRY:"土耳其里拉",AED:"阿联酋迪拉姆",SAR:"沙特里亚尔",BRL:"巴西雷亚尔",MXN:"墨西哥比索",ZAR:"南非兰特",RUB:"俄罗斯卢布"};
function renderCurrency(el){
 el.innerHTML='<div class="tb-row"><input id="fxAmt" inputmode="decimal" value="100" aria-label="金额">'
 +'<select id="fxFrom" aria-label="从货币"></select><button class="btn ghost" id="fxSwap" type="button">⇄</button>'
 +'<select id="fxTo" aria-label="到货币"></select></div><p class="out" id="fxOut" aria-live="polite">加载汇率中…</p>'
 +'<p class="muted" id="fxMeta"></p><div class="tb-row"><button class="btn ghost" id="fxHist" type="button">近 90 天走势（支持的货币）</button></div>'
 +'<div id="fxChart"></div>'+copyBtn();
 var rates=null,meta="";
 function opts(sel,def){sel.innerHTML=Object.keys(rates).sort().map(function(c){
  return '<option value="'+c+'"'+(c===def?" selected":"")+'>'+c+(CUR_NAMES[c]?" "+CUR_NAMES[c]:"")+"</option>"}).join("")}
 function calc(){if(!rates)return;var a=num($("fxAmt").value),f=$("fxFrom").value,t=$("fxTo").value;
  if(!isFinite(a)){$("fxOut").textContent="请输入有效金额。";return}
  var r=rates[t]/rates[f];
  $("fxOut").textContent=fmt(a)+" "+f+" = "+fmt(a*r)+" "+t+"（1 "+f+" = "+fmt(r)+" "+t+"）";
  $("fxMeta").textContent=meta}
 function apply(data,cached){rates=data.rates;
  meta="来源：ExchangeRate-API 免费公开接口 (open.er-api.com)；数据更新："+data.time_last_update_utc
   +(cached?"；当前为缓存数据（接口暂不可用时显示上次成功结果）":"；每日更新，非秒级实时，交易以银行/平台为准。");
  opts($("fxFrom"),"CNY");opts($("fxTo"),"USD");calc()}
 fetch("https://open.er-api.com/v6/latest/USD").then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(d){ls("pikerty-fx-cache",d);apply(d,false)})
 .catch(function(){var c=ls("pikerty-fx-cache");
  if(c)apply(c,true);else $("fxOut").textContent="汇率接口暂不可用，且无缓存。请稍后重试。";});
 ["fxAmt","fxFrom","fxTo"].forEach(function(id){$(id).addEventListener("input",calc);$(id).addEventListener("change",calc)});
 $("fxSwap").onclick=function(){var a=$("fxFrom").value;$("fxFrom").value=$("fxTo").value;$("fxTo").value=a;calc()};
 $("fxHist").onclick=function(){var f=$("fxFrom").value,t=$("fxTo").value,box=$("fxChart");
  box.innerHTML='<p class="muted">加载历史数据…</p>';
  var end=new Date(),start=new Date(Date.now()-90*864e5);
  function iso(d){return d.toISOString().slice(0,10)}
  fetch("https://api.frankfurter.dev/v1/"+iso(start)+".."+iso(end)+"?base="+f+"&symbols="+t)
  .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
   var pts=Object.keys(d.rates).sort().map(function(k){return[k,d.rates[k][t]]}).filter(function(p){return p[1]});
   if(pts.length<2)throw 0;
   var vs=pts.map(function(p){return p[1]}),mn=Math.min.apply(null,vs),mx=Math.max.apply(null,vs);
   var path=pts.map(function(p,i){var x=i/(pts.length-1)*560+20,
    y=150-(mx===mn?.5:(p[1]-mn)/(mx-mn))*120;return(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}).join(" ");
   box.innerHTML='<svg viewBox="0 0 600 180" class="tb-chart" role="img" aria-label="汇率走势"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
   +'<p class="muted">'+esc(f)+"→"+esc(t)+"："+pts[0][0]+" "+fmt(pts[0][1])+" → "+pts[pts.length-1][0]+" "+fmt(pts[pts.length-1][1])
   +"；区间 "+fmt(mn)+"–"+fmt(mx)+"。来源：Frankfurter（欧洲央行参考汇率），工作日更新。</p>"})
  .catch(function(){box.innerHTML='<p class="out">该货币对暂无免费历史数据（Frankfurter 覆盖主要货币），不生成虚假图表。</p>'})};
 bindCopy(el,function(){return $("fxOut").textContent});
}
var MARKETS=[["NYSE / NASDAQ（美股）","America/New_York","09:30","16:00"],["HKEX（港股）","Asia/Hong_Kong","09:30","16:00"],
["SSE / SZSE（A股）","Asia/Shanghai","09:30","15:00"],["TSE（日股）","Asia/Tokyo","09:00","15:30"],
["KRX（韩股）","Asia/Seoul","09:00","15:30"],["LSE（英股）","Europe/London","08:00","16:30"],
["Xetra（德股）","Europe/Berlin","09:00","17:30"],["Euronext Paris（法股）","Europe/Paris","09:00","17:30"],
["TSX（加股）","America/Toronto","09:30","16:00"],["ASX（澳股）","Australia/Sydney","10:00","16:00"],
["SGX（新股）","Asia/Singapore","09:00","17:00"]];
function renderMarket(el){
 function row(m){var now=new Date();
  var parts=new Intl.DateTimeFormat("en-GB",{timeZone:m[1],weekday:"short",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(now);
  var get=function(t){return parts.filter(function(p){return p.type===t})[0].value};
  var wd=get("weekday"),mins=(+get("hour")%24)*60+(+get("minute"));
  function t(s){return(+s.slice(0,2))*60+(+s.slice(3))}
  var open=["Sat","Sun"].indexOf(wd)<0&&mins>=t(m[2])&&mins<t(m[3]);
  return "<tr><td>"+esc(m[0])+"</td><td>"+m[2]+"–"+m[3]+"（当地）</td><td>"+wd+" "+get("hour")+":"+get("minute")+"</td><td>"+(open?"● 常规时段内":"○ 非交易时段")+"</td></tr>"}
 el.innerHTML='<div class="tb-table"><table><thead><tr><th>市场</th><th>常规时段</th><th>当地现在</th><th>状态估算</th></tr></thead><tbody>'
  +MARKETS.map(row).join("")+'</tbody></table></div>'
  +'<p class="muted">说明：按 IANA 时区自动处理夏令时；不含节假日、午休（A股/港股等有午休）与盘前盘后。'
  +'股票实时价格受交易所授权与费用限制，免费无密钥源不可靠，本站不抓取、不伪造行情；需要价格请用交易所或券商官方渠道。'
  +'指数参考：S&amp;P 500、NASDAQ、恒生、上证、深证、沪深300、日经225、DAX、FTSE 100、CAC 40、ASX 200。</p>';
}

function fields(el,defs,fn){el.innerHTML=defs.map(function(d){
 return '<label class="tb-field">'+esc(d[1])+' <input id="'+d[0]+'" inputmode="decimal" value="'+(d[2]||"")+'"></label>'}).join("")
 +'<p class="out" aria-live="polite"></p>'+copyBtn();
 var out=el.querySelector(".out");
 function run(){try{out.textContent=fn(function(id){return num($(id).value)})}catch(e){out.textContent="输入有误，请检查。"}}
 defs.forEach(function(d){$(d[0]).addEventListener("input",run)});
 bindCopy(el,function(){return out.textContent});run()}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a}
function renderMath(el){fields(el,[["mA","数 A",12],["mB","数 B",18],["mPct","百分比 %",15],["mN","n（阶乘/组合）",10],["mK","k（组合）",3]],
 function(g){var a=g("mA"),b=g("mB"),n=g("mN"),k=g("mK");
  function fact(x){if(x<0||x%1||x>170)return NaN;var r=1;for(var i=2;i<=x;i++)r*=i;return r}
  function prime(x){if(x<2||x%1)return false;for(var i=2;i*i<=x;i++)if(x%i===0)return false;return true}
  var comb=(n>=k&&k>=0)?fact(n)/(fact(k)*fact(n-k)):NaN;
  return "A 的 "+fmt(g("mPct"))+"% = "+fmt(a*g("mPct")/100)+"；A/B = "+fmt(a/b)
  +"；gcd(A,B)="+fmt(gcd(a,b))+"，lcm="+fmt(Math.abs(a*b)/gcd(a,b))
  +"；A "+(prime(a)?"是质数":"不是质数")+"；√A="+fmt(Math.sqrt(a))+"；n!="+fmt(fact(n))
  +"；C(n,k)="+fmt(comb)+"，P(n,k)="+fmt(comb*fact(k))})}
function renderFinance(el){fields(el,[["fP","本金",10000],["fR","年利率 %",3],["fY","年限",5],["fLoan","贷款额",500000],["fLR","贷款年利率 %",4],["fLM","贷款月数",240]],
 function(g){var p=g("fP"),r=g("fR")/100,y=g("fY"),L=g("fLoan"),mr=g("fLR")/1200,m=g("fLM");
  var comp=p*Math.pow(1+r,y),simp=p*(1+r*y);
  var pay=mr===0?L/m:L*mr/(1-Math.pow(1+mr,-m));
  return "复利终值 "+fmt(comp)+"（利息 "+fmt(comp-p)+"）；单利终值 "+fmt(simp)
  +"；贷款月供 "+fmt(pay)+"，总还款 "+fmt(pay*m)+"，总利息 "+fmt(pay*m-L)+"。假设利率固定、不计费用税费，非投资建议。"})}
function renderPhysics(el){fields(el,[["pV","电压 V",220],["pI","电流 A",2],["pM","质量 kg",10],["pVel","速度 m/s",5],["pR1","电阻1 Ω",100],["pR2","电阻2 Ω",200],["pFreq","频率 Hz",1000]],
 function(g){var v=g("pV"),i=g("pI");
  return "电阻 R=V/I="+fmt(v/i)+" Ω；电功率 P=VI="+fmt(v*i)+" W；动能 ½mv²="+fmt(.5*g("pM")*g("pVel")*g("pVel"))
  +" J；电阻串联 "+fmt(g("pR1")+g("pR2"))+" Ω，并联 "+fmt(1/(1/g("pR1")+1/g("pR2")))
  +" Ω；波长 λ=c/f="+fmt(299792458/g("pFreq"))+" m（真空光速）"})}
var ELEMENTS={H:1.008,He:4.003,C:12.011,N:14.007,O:15.999,F:18.998,Na:22.99,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,K:39.098,Ca:40.078,Fe:55.845,Cu:63.546,Zn:65.38,Ag:107.87,I:126.9,Au:196.97,Pb:207.2};
function molarMass(formula){var total=0,m,re=/([A-Z][a-z]?)(\d*)/g,found=false;
 while((m=re.exec(formula))){if(!m[1])continue;if(!(m[1] in ELEMENTS))return NaN;
  total+=ELEMENTS[m[1]]*(m[2]?+m[2]:1);found=true}return found?total:NaN}
function renderChem(el){
 el.innerHTML='<div class="tb-row"><input id="cF" value="H2O" aria-label="化学式" placeholder="化学式，如 C6H12O6"></div>'
 +'<div class="tb-row"><label class="tb-field">物质的量 mol <input id="cMol" inputmode="decimal" value="0.5"></label>'
 +'<label class="tb-field">体积 L <input id="cVol" inputmode="decimal" value="1"></label>'
 +'<label class="tb-field">[H+] mol/L <input id="cH" inputmode="decimal" value="0.001"></label></div>'
 +'<p class="out" aria-live="polite"></p><p class="muted">元素表覆盖常见 22 种元素；不支持括号式（如 Ca(OH)2 请展开为 CaO2H2）。</p>'+copyBtn();
 var out=el.querySelector(".out");
 function run(){var mm=molarMass($("cF").value.trim()),mol=num($("cMol").value),vol=num($("cVol").value),h=num($("cH").value);
  out.textContent=isFinite(mm)?("摩尔质量 "+fmt(mm)+" g/mol；"+fmt(mol)+" mol = "+fmt(mm*mol)+" g；浓度 "
   +fmt(mol/vol)+" mol/L；pH = "+fmt(-Math.log10(h))):"化学式无法识别（检查元素符号大小写）。"}
 ["cF","cMol","cVol","cH"].forEach(function(id){$(id).addEventListener("input",run)});
 bindCopy(el,function(){return out.textContent});run()}
function renderText(el){
 el.innerHTML='<textarea id="tIn" placeholder="粘贴文本，每行一项也可"></textarea>'
 +'<div class="tb-row"><input id="tFind" placeholder="查找"><input id="tRep" placeholder="替换为"></div>'
 +'<div class="tb-row">'+[["dedupe","行去重"],["sort","行排序"],["trim","去空行/首尾空格"],["half","全角→半角"],["full","半角→全角"],["replace","批量替换"]]
 .map(function(b){return '<button class="btn ghost" type="button" data-t="'+b[0]+'">'+b[1]+"</button>"}).join("")+'</div>'
 +'<p class="muted" id="tStat"></p><pre class="out" id="tOut"></pre>'+copyBtn();
 function stat(){var v=$("tIn").value;
  $("tStat").textContent="字符 "+v.length+" · 词 "+(v.trim()?v.trim().split(/\s+/).length:0)
  +" · 行 "+(v?v.split("\n").length:0)+" · UTF-8 字节 "+new TextEncoder().encode(v).length}
 $("tIn").addEventListener("input",stat);stat();
 el.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){var v=$("tIn").value,lines=v.split("\n");
  var op=b.dataset.t,r=v;
  if(op==="dedupe")r=lines.filter(function(x,i){return lines.indexOf(x)===i}).join("\n");
  if(op==="sort")r=lines.slice().sort(function(a,b2){return a.localeCompare(b2,"zh")}).join("\n");
  if(op==="trim")r=lines.map(function(x){return x.trim()}).filter(Boolean).join("\n");
  if(op==="half")r=v.replace(/[\uFF01-\uFF5E]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/\u3000/g," ");
  if(op==="full")r=v.replace(/[!-~]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0xFEE0)}).replace(/ /g,"\u3000");
  if(op==="replace"&&$("tFind").value)r=v.split($("tFind").value).join($("tRep").value);
  $("tOut").textContent=r}});
 bindCopy(el,function(){return $("tOut").textContent})}
function renderEncode(el){
 el.innerHTML='<textarea id="eIn" placeholder="输入文本"></textarea><div class="tb-row">'
 +[["uni","→ Unicode 转义"],["ununi","Unicode 还原"],["hex","→ Hex"],["unhex","Hex 还原"],["ent","→ HTML 实体"],["uuid","生成 UUID"],["rand","随机字符串(32)"]]
 .map(function(b){return '<button class="btn ghost" type="button" data-e="'+b[0]+'">'+b[1]+"</button>"}).join("")
 +'</div><pre class="out" id="eOut"></pre>'+copyBtn();
 el.querySelectorAll("[data-e]").forEach(function(b){b.onclick=function(){var v=$("eIn").value,op=b.dataset.e,r="";
  try{
  if(op==="uni")r=v.split("").map(function(c){return"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0")}).join("");
  if(op==="ununi")r=v.replace(/\\u([0-9a-fA-F]{4})/g,function(_,h){return String.fromCharCode(parseInt(h,16))});
  if(op==="hex")r=Array.from(new TextEncoder().encode(v)).map(function(x){return x.toString(16).padStart(2,"0")}).join(" ");
  if(op==="unhex")r=new TextDecoder().decode(new Uint8Array(v.replace(/[^0-9a-fA-F]/g,"").match(/../g).map(function(h){return parseInt(h,16)})));
  if(op==="ent")r=v.split("").map(function(c){return"&#"+c.charCodeAt(0)+";"}).join("");
  if(op==="uuid")r=crypto.randomUUID?crypto.randomUUID():"浏览器不支持";
  if(op==="rand"){var cs="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789",buf=new Uint32Array(32);
   crypto.getRandomValues(buf);r=Array.from(buf).map(function(x){return cs[x%cs.length]}).join("")}
  }catch(e){r="转换失败，请检查输入格式。"}
  $("eOut").textContent=r}});
 bindCopy(el,function(){return $("eOut").textContent})}

var CITIES=[["北京","Asia/Shanghai"],["新加坡","Asia/Singapore"],["东京","Asia/Tokyo"],["伦敦","Europe/London"],["纽约","America/New_York"],["洛杉矶","America/Los_Angeles"],["悉尼","Australia/Sydney"],["UTC","UTC"]];
function renderTime(el){
 el.innerHTML='<div class="tb-table"><table><thead><tr><th>城市</th><th>当前时间</th></tr></thead><tbody id="wClock"></tbody></table></div>'
 +'<div class="tb-row"><label class="tb-field">日期 A <input type="date" id="dA"></label>'
 +'<label class="tb-field">日期 B <input type="date" id="dB"></label>'
 +'<label class="tb-field">倒计时到 <input type="datetime-local" id="dC"></label></div>'
 +'<p class="out" id="dOut" aria-live="polite"></p>'+copyBtn();
 function tick(){var now=new Date();
  $("wClock").innerHTML=CITIES.map(function(c){return "<tr><td>"+c[0]+"</td><td>"
   +new Intl.DateTimeFormat("zh-CN",{timeZone:c[1],month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now)+"</td></tr>"}).join("");
  calc()}
 function calc(){var a=$("dA").value,b=$("dB").value,parts=[];
  if(a&&b){var da=new Date(a+"T00:00:00Z"),db=new Date(b+"T00:00:00Z"),days=Math.round((db-da)/864e5);
   var wd=0,step=days>=0?1:-1;for(var i=0;i<Math.abs(days);i++){var d=new Date(da.getTime()+step*(i+1)*864e5);
    if(d.getUTCDay()%6!==0)wd+=step}
   parts.push("间隔 "+days+" 天（约 "+fmt(days/7)+" 周），其中工作日（周一至五，不含节假日）"+wd+" 天")}
  if($("dC").value){var ms=new Date($("dC").value)-Date.now();
   parts.push(ms>=0?"倒计时还剩 "+Math.floor(ms/864e5)+" 天 "+Math.floor(ms/36e5)%24+" 时 "+Math.floor(ms/6e4)%60+" 分":"目标时间已过")}
  $("dOut").textContent=parts.join("；")||"选择日期计算间隔与工作日。"}
 ["dA","dB","dC"].forEach(function(id){$(id).addEventListener("input",calc)});
 tick();var iv=setInterval(function(){if(!document.body.contains(el)){clearInterval(iv);return}tick()},1000);
 bindCopy(el,function(){return $("dOut").textContent})}
function haversine(lat1,lon1,lat2,lon2){var R=6371.0088,d=function(x){return x*Math.PI/180};
 var a=Math.sin(d(lat2-lat1)/2)**2+Math.cos(d(lat1))*Math.cos(d(lat2))*Math.sin(d(lon2-lon1)/2)**2;
 return 2*R*Math.asin(Math.sqrt(a))}
function renderGeo(el){fields(el,[["gLat1","纬度1",39.9042],["gLon1","经度1",116.4074],["gLat2","纬度2",31.2304],["gLon2","经度2",121.4737]],
 function(g){var d=haversine(g("gLat1"),g("gLon1"),g("gLat2"),g("gLon2"));
  function dms(x){var s=x<0?"-":"",a=Math.abs(x),deg=Math.floor(a),min=Math.floor((a-deg)*60),
   sec=((a-deg)*60-min)*60;return s+deg+"°"+min+"′"+sec.toFixed(2)+"″"}
  return "大圆距离 "+fmt(d)+" km（"+fmt(d/1.609344)+" mi）；点1 "+dms(g("gLat1"))+", "+dms(g("gLon1"))
  +"；点2 "+dms(g("gLat2"))+", "+dms(g("gLon2"))})}
function moonPhase(date){var syn=29.53058867,known=Date.UTC(2000,0,6,18,14)/864e5;
 var age=((date.getTime()/864e5-known)%syn+syn)%syn;
 var illum=(1-Math.cos(2*Math.PI*age/syn))/2;
 var names=["新月","娥眉月","上弦月","盈凸月","满月","亏凸月","下弦月","残月"];
 return{age:age,illum:illum,name:names[Math.round(age/syn*8)%8]}}
function sunTimes(date,lat,lon){ /* NOAA approximation, returns UTC hours */
 var rad=Math.PI/180,N=Math.floor((date-Date.UTC(date.getUTCFullYear(),0,0))/864e5);
 function calc(isRise){var lngHour=lon/15,t=N+((isRise?6:18)-lngHour)/24;
  var M=.9856*t-3.289,L=M+1.916*Math.sin(M*rad)+.02*Math.sin(2*M*rad)+282.634;L=(L+360)%360;
  var RA=Math.atan(.91764*Math.tan(L*rad))/rad;RA=(RA+360)%360;RA+=Math.floor(L/90)*90-Math.floor(RA/90)*90;RA/=15;
  var sinDec=.39782*Math.sin(L*rad),cosDec=Math.cos(Math.asin(sinDec));
  var cosH=(Math.cos(90.833*rad)-sinDec*Math.sin(lat*rad))/(cosDec*Math.cos(lat*rad));
  if(cosH>1||cosH<-1)return null;
  var H=isRise?360-Math.acos(cosH)/rad:Math.acos(cosH)/rad;H/=15;
  var T=H+RA-.06571*t-6.622;return((T-lngHour)%24+24)%24}
 return{rise:calc(true),set:calc(false)}}
function renderAstro(el){fields(el,[["aLat","纬度",39.9],["aLon","经度",116.4]],
 function(g){var now=new Date(),mp=moonPhase(now),st=sunTimes(now,g("aLat"),g("aLon"));
  function hm(h){if(h==null)return"极昼/极夜无日出日落";var m=Math.round(h*60);
   return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")+" UTC"}
  return "今日月相："+mp.name+"，月龄 "+fmt(mp.age)+" 天，照亮 "+fmt(mp.illum*100)
  +"%；日出约 "+hm(st.rise)+"，日落约 "+hm(st.set)+"（公式计算值，误差数分钟，非实时观测）"})}
var HTTP_CODES={200:"OK 成功",201:"Created 已创建",204:"No Content 无内容",301:"Moved Permanently 永久重定向",302:"Found 临时重定向",304:"Not Modified 未修改",400:"Bad Request 请求错误",401:"Unauthorized 未授权",403:"Forbidden 禁止访问",404:"Not Found 未找到",405:"Method Not Allowed 方法不允许",408:"Request Timeout 超时",409:"Conflict 冲突",410:"Gone 已删除",422:"Unprocessable Entity 无法处理",429:"Too Many Requests 请求过多",500:"Internal Server Error 服务器错误",502:"Bad Gateway 网关错误",503:"Service Unavailable 服务不可用",504:"Gateway Timeout 网关超时"};
function renderDev(el){
 el.innerHTML='<textarea id="dvIn" placeholder="粘贴 JWT（仅本地解码）或 Cron 表达式（如 0 9 * * 1-5）或 HTTP 状态码（如 404）"></textarea>'
 +'<div class="tb-row"><button class="btn ghost" type="button" id="dvJwt">解码 JWT</button>'
 +'<button class="btn ghost" type="button" id="dvCron">解析 Cron</button>'
 +'<button class="btn ghost" type="button" id="dvHttp">查状态码</button>'
 +'<input type="color" id="dvColor" value="#3366ff" aria-label="颜色"></div>'
 +'<pre class="out" id="dvOut"></pre>'+copyBtn();
 function b64u(s){s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";
  return decodeURIComponent(atob(s).split("").map(function(c){return"%"+c.charCodeAt(0).toString(16).padStart(2,"0")}).join(""))}
 $("dvJwt").onclick=function(){try{var p=$("dvIn").value.trim().split(".");
  if(p.length<2)throw 0;
  $("dvOut").textContent="Header:\n"+JSON.stringify(JSON.parse(b64u(p[0])),null,2)
  +"\nPayload:\n"+JSON.stringify(JSON.parse(b64u(p[1])),null,2)
  +"\n（仅解码，未验证签名；勿把真实 Token 发给第三方）"}catch(e){$("dvOut").textContent="JWT 格式无法识别。"}};
 $("dvCron").onclick=function(){var f=$("dvIn").value.trim().split(/\s+/);
  var names=["分钟","小时","日","月","星期"];
  $("dvOut").textContent=f.length===5?f.map(function(x,i){return names[i]+": "+x}).join("\n")
  +"\n说明：* 任意，*/n 每 n，a-b 范围，a,b 列表。":"请输入 5 段 Cron 表达式。"};
 $("dvHttp").onclick=function(){var c=$("dvIn").value.trim();
  $("dvOut").textContent=HTTP_CODES[c]?c+" "+HTTP_CODES[c]:"未收录该状态码（已收录常用 20 个）。"};
 $("dvColor").addEventListener("input",function(){var h=this.value,
  r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);
  var mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2;
  $("dvOut").textContent=h.toUpperCase()+" · rgb("+r+", "+g+", "+b+") · hsl 明度 "+fmt(l*100)+"%"});
 bindCopy(el,function(){return $("dvOut").textContent})}
function renderFile(el){
 el.innerHTML='<textarea id="fIn" placeholder="粘贴 CSV（首行为表头）或 JSON 数组"></textarea>'
 +'<div class="tb-row"><button class="btn ghost" type="button" id="fToJson">CSV → JSON</button>'
 +'<button class="btn ghost" type="button" id="fToCsv">JSON → CSV</button></div>'
 +'<pre class="out" id="fOut"></pre>'+copyBtn();
 function parseCsv(text){var rows=[],row=[],cell="",q=false;
  for(var i=0;i<text.length;i++){var c=text[i];
   if(q){if(c==='"'&&text[i+1]==='"'){cell+='"';i++}else if(c==='"')q=false;else cell+=c}
   else if(c==='"')q=true;else if(c===","){row.push(cell);cell=""}
   else if(c==="\n"){row.push(cell);rows.push(row);row=[];cell=""}
   else if(c!=="\r")cell+=c}
  if(cell||row.length){row.push(cell);rows.push(row)}return rows}
 $("fToJson").onclick=function(){try{var rows=parseCsv($("fIn").value.trim()),head=rows[0];
  var objs=rows.slice(1).filter(function(r){return r.length>1||r[0]}).map(function(r){
   var o={};head.forEach(function(h,i){o[h]=r[i]||""});return o});
  $("fOut").textContent=JSON.stringify(objs,null,2)}catch(e){$("fOut").textContent="CSV 解析失败。"}};
 $("fToCsv").onclick=function(){try{var arr=JSON.parse($("fIn").value);
  if(!Array.isArray(arr)||!arr.length)throw 0;
  var keys=Object.keys(arr[0]);
  function cell(v){v=v==null?"":String(v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
  $("fOut").textContent=[keys.join(",")].concat(arr.map(function(o){
   return keys.map(function(k){return cell(o[k])}).join(",")})).join("\n")}
  catch(e){$("fOut").textContent="需要 JSON 对象数组。"}};
 bindCopy(el,function(){return $("fOut").textContent})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
