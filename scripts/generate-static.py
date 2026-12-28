#!/usr/bin/env python3
"""从 data/resources.json 生成分类页/限时优惠页/首页的静态 HTML 内容。
无 JS、爬虫、微信内置浏览器也能看到资源列表；JS 加载后同内容接管筛选搜索。
数据变更后重跑本脚本即可，不要手改生成区。"""
import json, re, html, os, datetime
from urllib.parse import quote as urlquote
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = json.load(open(os.path.join(ROOT, 'data/resources.json'), encoding='utf-8'))
CATS = [
 ('ai','AI 与人工智能','对话、编程、图像、视频、语音与开源模型等 AI 工具，只收官方入口。'),
 ('courses','全球大学与公开课程','国际大学公开课、编程与数据科学课程，免费学习为主，证书费用单独标注。'),
 ('certificates','证书与职业技能','免费或低成本的职业证书与技能认证，区分免费学习与免费拿证。'),
 ('benefits','福利中心','学生软件、云服务额度与教育优惠，写明认证条件与官方申请入口。'),
 ('life','生活','出行、政务、医保、消费维权等国内官方生活服务入口。'),
 ('humanities','人文','图书馆、博物馆、文学与历史等免费人文资源。'),
 ('finance','金融','央行、统计局、交易所等官方数据与投资者教育；不荐股，附风险提示。'),
 ('abroad','出国','各国签证与领事服务的政府官网入口，以官方最新规定为准。'),
 ('tools','在线实用工具','本站纯前端工具，本地处理不上传，无需注册。'),
 ('research','科研与学术','论文搜索、文献管理、数据集与科研工具。'),
 ('developer','开发者与开源','开发文档、在线编辑器、部署平台、数据库与 UI 组件库。'),
 ('software','软件与数字工具','常用软件的官方网站与官方下载入口。'),
 ('browser','浏览器与扩展','浏览器与扩展的官方入口。'),
 ('utilities','外部实用服务','文件处理、设计与效率类在线服务。'),
 ('news','全球新闻与媒体','国内外新闻媒体官方入口。'),
]
CAT_TITLE = {c[0]: c[1] for c in CATS}
# Expiry is an Asia/Shanghai calendar date, matching hub.js shDate();
# date.today() would follow the build machine's timezone instead.
try:
    from zoneinfo import ZoneInfo
    TODAY = datetime.datetime.now(ZoneInfo('Asia/Shanghai')).date().isoformat()
except Exception:
    TODAY = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).date().isoformat()
def is_expired(r): return bool(r.get('expires_at') and r['expires_at'] < TODAY)
def safe_url(u):
    # esc() stops attribute breakout, not javascript:/data: schemes.
    u = str(u or '').strip()
    return u if re.match(r'(https?://|mailto:|#|downloads/[\w./-]+$|[\w-]+\.html([?#].*)?$)', u, re.I) else '#'
def esc(s): return html.escape(str(s or ''), quote=True)
def domain(r):
    m = re.match(r'https?://([^/]+)', r.get('official_url') or '')
    return m.group(1).replace('www.','') if m else 'pikerty.github.io'
def cover_v(r):
    h = 0
    for ch in r['id']: h = (h*31 + ord(ch)) % 997
    return h % 4
def card(r):
    exp = ''
    if r.get('expires_at'):
        exp = (f' <span class="xbadge x-expired">已过期 {esc(r["expires_at"])}</span>' if is_expired(r)
               else f' <span class="ptag">截止 {esc(r["expires_at"])}</span>')
    offer = ''
    if r.get('limited_offer'):
        offer = f'<p class="offer-line"><strong>能得到什么：</strong>{esc(r["description"])}<br><strong>谁能领：</strong>{esc(r.get("eligibility",""))}<br><strong>何时截止：</strong>{esc(r.get("expires_at") or "以官网为准")}</p>'
    main = ''
    if r.get('official_url'):
        main = f'<a href="{esc(safe_url(r["official_url"]))}" target="_blank" rel="noopener noreferrer">访问官网 <span class="arrow">↗</span></a>'
    rid = urlquote(str(r['id']), safe='')
    return (f'<article class="card{" card-expired" if is_expired(r) else ""}"><a class="cover cover-v{cover_v(r)}" href="resource.html?id={rid}">'
      f'<span class="cover-mono" aria-hidden="true">{esc(r.get("icon",""))}</span><span class="cover-meta"><span class="cover-name">{esc(r["name"])}</span>'
      f'<span class="cover-dom">{esc(domain(r))}</span></span><span class="cover-cat">{esc(CAT_TITLE.get(r["category"],r["category"]))}</span></a>'
      f'<div class="row"><div class="icon" aria-hidden="true">{esc(r.get("icon",""))}</div></div>'
      f'<h3><a href="resource.html?id={rid}">{esc(r["name"])}</a></h3><p>{esc(r["description"])}</p>{offer}<div class="spacer"></div>'
      f'<div class="tags">{" ".join("#"+esc(t) for t in r.get("tags",[])[:3])}</div>'
      f'<div class="meta">{esc(CAT_TITLE.get(r["category"],r["category"]))} <span class="ptag">{esc(r.get("pricing",""))}</span> '
      f'<span class="vdate">{esc(r.get("platform",""))} · {esc(r.get("updated_at",""))}</span>{exp}'
      f'{" <span class=ptag>"+esc(r["region"])+"</span>" if r.get("region") else ""}'
      f'{" <span class=ptag>需学生身份</span>" if r.get("student_required") else ""}</div>'
      f'<div class="actions">{main}<a href="resource.html?id={rid}">详情</a></div></article>')
def read(p): return open(os.path.join(ROOT,p), encoding='utf-8').read()
def write(p,s): open(os.path.join(ROOT,p),'w',encoding='utf-8').write(s)
def set_meta(s, desc):
    s = re.sub(r'(<meta name="description" content=")[^"]*(")', r'\g<1>'+esc(desc)+r'\g<2>', s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*(")', r'\g<1>'+esc(desc)+r'\g<2>', s, count=1)
    return s
# 分类页静态化
for cid, title, desc in CATS:
    page = 'tools.html' if cid=='tools' else cid+'.html'
    items = [r for r in RES if r['category']==cid]
    items.sort(key=lambda r: (is_expired(r), not r.get('featured')))
    s = read(page)
    full_desc = f'{desc} 共 {len(items)} 项，含费用、地区、领取条件与官方链接，核对日期见详情。'
    s = set_meta(s, full_desc)
    if cid == 'tools':
        block = ('<!--STATIC-START--><section class="wrap"><h2>工具列表</h2><p class="sub">'+esc(full_desc)+'</p><div class="grid">'
                 + ''.join(card(r) for r in items) + '</div></section><!--STATIC-END-->')
        if '<!--STATIC-START-->' in s:
            s = re.sub(r'<!--STATIC-START-->.*?<!--STATIC-END-->', block, s, flags=re.S)
        else:
            s = s.replace('</main>', block+'</main>')
    else:
        s = re.sub(r'(<p class="sub" data-page-sub>)[^<]*(</p>)', r'\g<1>'+esc(full_desc)+r'\g<2>', s, count=1)
        s = re.sub(r'(<p id="count" class="muted">)[^<]*(</p>)', r'\g<1>'+f'共 {len(items)} 项资源'+r'\g<2>', s, count=1)
        s = re.sub(r'(<div id="grid" class="grid">).*?(</div><p id="empty")',
                   lambda m: m.group(1)+''.join(card(r) for r in items)+m.group(2), s, count=1, flags=re.S)
    write(page, s)
    print(page, len(items))
# 限时优惠页（由 benefits.html 模板生成）
offers = [r for r in RES if r.get('limited_offer')]
offers.sort(key=lambda r: (is_expired(r), r.get('expires_at') or '9999'))  # expired sink last
s = read('benefits.html')
s = s.replace('福利中心 — PIKERTY 公益数字资源库', '限时优惠 — PIKERTY 公益数字资源库')
s = s.replace('canonical" href="https://Pikerty.github.io/benefits.html"', 'canonical" href="https://Pikerty.github.io/offers.html"')
s = s.replace('data-category="benefits"', 'data-category="offers"')
s = s.replace('data-title-key="cat:benefits"', 'data-title-key="offers_title"')
s = s.replace('data-desc-key="cat:benefits"', 'data-desc-key="offers_desc"')
s = re.sub(r'(<h1 data-page-h1>)[^<]*(</h1>)', r'\g<1>限时优惠\g<2>', s, count=1)
desc = f'只收官方免费活动：学生优惠、免费试用与免费额度，写明领取条件、步骤与到期日。共 {len(offers)} 项，过期自动标记并排到最后。'
s = set_meta(s, desc)
s = re.sub(r'(<p class="sub" data-page-sub>)[^<]*(</p>)', r'\g<1>'+esc(desc)+r'\g<2>', s, count=1)
s = re.sub(r'(<p id="count" class="muted">)[^<]*(</p>)', r'\g<1>'+f'共 {len(offers)} 项资源'+r'\g<2>', s, count=1)
s = re.sub(r'(<div id="grid" class="grid">).*?(</div><p id="empty")',
           lambda m: m.group(1)+''.join(card(r) for r in offers)+m.group(2), s, count=1, flags=re.S)
write('offers.html', s); print('offers.html', len(offers))
# 首页：统计/分类/精选/最新/限时优惠静态刷新
s = read('index.html')
free_n = sum(1 for r in RES if ('免费' in (r.get('pricing') or '') or '开源' in (r.get('pricing') or '')))
s = re.sub(r'(<p class="hero-stats" id="heroStats">)[^<]*(</p>)',
           r'\g<1>'+f'{len(RES)} 项资源 · {len(CATS)} 个分类 · {free_n} 项含免费额度 · 官方入口逐项核对'+r'\g<2>', s, count=1)
catgrid = ''.join(f'<a class="cat" href="{"tools.html" if c[0]=="tools" else c[0]+".html"}"><strong>{esc(c[1])}</strong><span class="muted">{sum(1 for r in RES if r["category"]==c[0])} 项资源 →</span></a>' for c in CATS)
s = re.sub(r'(<div id="catGrid" class="catgrid">).*?(</div></section>)', lambda m: m.group(1)+catgrid+m.group(2), s, count=1, flags=re.S)
feat = [r for r in RES if r.get('featured') and not is_expired(r)][:6]
latest = sorted(sorted(RES, key=lambda r: r.get('updated_at') or '', reverse=True), key=is_expired)[:6]  # stable: expired sink, as in hub.js
for mode, items in [('featured',feat),('latest',latest),('offers',offers[:6])]:
    s = re.sub(r'(<div class="grid" data-render="'+mode+r'">).*?(</div></section>)',
               lambda m, it=items: m.group(1)+''.join(card(r) for r in it)+m.group(2), s, count=1, flags=re.S)
write('index.html', s); print('index.html refreshed', len(RES))
