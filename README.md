# PIKERTY — Public Digital Resource Library

PIKERTY 公益数字资源库：面向所有互联网用户开放的公益型数字资源平台，帮助访客发现、了解和访问优质数字工具、AI 服务、大学公开课、证书项目、学生福利、全球新闻媒体、学术研究资源和开发者平台。

- 网站：https://Pikerty.github.io
- 仓库：https://github.com/Pikerty/Pikerty.github.io
- Creator: Pikerty
- Founder & Maintainer: Pikerty
- Designed and maintained by Pikerty.
- Copyright © 2026-2027 Pikerty. All rights reserved.
- 关注创作者：[GitHub](https://github.com/Pikerty) · [X](https://x.com/PikertyLvery) · [Telegram](https://t.me/Alexwest_Pikerty) · [Instagram](https://www.instagram.com/pikertylvery) · [Facebook](https://www.facebook.com/profile.php?id=61595852169522)

## 内容体系

- AI 与人工智能、全球大学与公开课程、证书与职业技能、福利中心
- 生活（出行/政务/医保/消费维权）、人文（图书馆/博物馆/文学/艺术）、金融（官方数据与投教，不荐股）、出国（各国签证与领事官方入口）
- 软件与数字工具、浏览器与扩展、在线实用工具、外部实用服务
- 科研与学术、全球新闻与媒体、开发者与开源资源
- 每项资源有独立详情页（`resource.html?id=...`），含来源、授权、费用、资格与核实日期
- 站内工具为纯前端实现，输入只在访客浏览器内处理
- 下载中心：`downloads.html`（官方下载页与 GitHub Releases 入口汇总，不托管安装包；无官方下载的资源标注在线使用）
- 站内可下载资源：`downloads/pikerty-resource-index.csv`、`downloads/resource-submission-template.md`
- 原创视觉资产：`assets/hero-art.svg`（全站黑白灰背景插画）、`assets/poster-cover.svg`（主题海报封面，首页展示并作分享封面）

## 数据与维护

- 资源数据：`data/resources.json`（前端读取 `data/resources.js`），字段含 id、name、description、category、subcategory、region、expires_at、student_required、tags、resource_type、official_url、local_file、license、pricing、eligibility、language、last_verified、updated_at
- 只收录真实可验证的官方入口；不虚构免费额度、证书或福利；资格与地区限制以官网为准
- 不托管未经授权的软件、论文或受版权保护内容；外部资源只提供官方链接
- 资源建议请通过 GitHub Issues 提交，可先下载提交模板

## 技术

GitHub Pages 静态部署，纯 HTML + CSS + JavaScript，无付费 API、无后端、无需注册登录。收藏与最近访问只保存在浏览器本地。

## 更新记录

见 [`CHANGELOG.md`](CHANGELOG.md)。

当前版本 v4.1：黑白灰极简视觉、昼夜模式（跟随系统外观、选择保存在浏览器本地）、首页居中隐藏搜索点击丝滑展开、1240px 居中网格、滚动渐入、12 种语言（含阿拉伯语 RTL）；资源数据含英文名称与说明字段（name_en / description_en），语言选择保存在浏览器本地并可通过 ?lang= 分享。

- v5.0（2026-12-22）：资源详情做深、访问/下载入口模型、费用/平台/类型筛选与排序、免费专区、SHA-256 站内工具。
- v5.1（2026-12-22）：页脚创作者社交链接（GitHub / X / Telegram / Instagram / Facebook）。
- v5.2（2026-12-22）：排版宽松化——大标题行高与字距放宽、首屏与区块留白加大、正文行高 1.85、卡片内边距与间距加大，整体更简约安静。
- v5.3（2026-12-22）：Telegram 手机号形式链接临时下线（页脚与 README），待确认 @用户名后以用户名链接恢复，避免公开暴露号码。
- v5.4（2026-12-22）：Telegram 以用户名链接恢复（@Alexwest_Pikerty，页脚与 README），不再暴露手机号。
- v5.5（2026-12-22）：多端兼容（手机/iPad/平板/Windows、刘海安全区、触摸 44px、高对比度与打印）+ 苹果风原创黑白灰背景插画（深/浅色自适应、毛玻璃卡片）+ 主题海报封面（首页展示、og:image 分享图）。
- v6.1（2026-12-24）：SEO/无障碍/首屏兜底——文案预填中文兜底（无 JS 不空白）、canonical、theme-color、404 noindex、跳过链接、sitemap 日期更新。
- v6.0（2026-12-23）：Apple 级视觉与交互重构——首屏依次升入、页面连贯过渡、导航滚动收缩与当前页指示、阅读进度细线、语言菜单/全局搜索动画与焦点回收、回到顶部、按钮与输入完整状态、卡片分层阴影与触摸/悬停分离、reduced-motion 降级；无新依赖，黑白灰与昼夜模式保留。

- v7.0（2026-12-24）：编辑式重设计，去卡片化、发丝线索引排版、左对齐首屏，详见 CHANGELOG。
- v9.0 第三阶段（2026-12-24）：首页搜索常开+轮换提示+热门搜索+随机发现，新增 AI/科研开发者专区，资源扩至 144 项，本地二维码生成器（共 20 工具），网格/列表切换。
- v8.0 PIKERTY 3.0（2026-12-24）：Ctrl+K 命令面板、高级筛选 URL 同步、资源比较、发现中心（discover.html）、我的资源库（library.html，收藏夹/备份导入导出）、提交与反馈（submit.html + Issue 模板）、密码生成器与大小写转换（共 19 工具）。
- v11.0（2026-12-24）：设计变量体系、正文行高 1.7、统一按压反馈、WCAG AA 对比度、触感反馈（震动+pulse 视觉替代）、safe-area；分支 PR #2 合并上线。
- v12.0（2026-12-24）：字体排版清晰化——正文 17px/行高 1.9、Hero 与区块/卡片间距整体放宽、辅助文字对比度提高。
- v13.0 阶段1（2026-12-25）：pricing 写法 15 种统一为 7 种（细节保留在资格说明）、123 条外链全量检测并修复 1 条真死链、PNG 分享封面已备好待手动上传（推送工具不支持二进制）、Lighthouse 本地基线性能 89/无障碍 100/SEO 100。
- v14.0 阶段2（2026-12-25）：173 项资源补齐子类/地区/有效期/学生身份字段，新建生活/人文/金融/出国四大类与页面（首批 29 项官方资源，金融附风险提示），修复首页分类表未定义 bug，详情页展示新字段、过期自动沉底。
- v17.0 阶段5（2026-12-25）：全量测试验收（26 页×7 宽度、键盘、对比度 AA、Lighthouse 移动性能 97/无障碍 100/SEO 100、站内外死链全查无真死链），修复下载/提交页标题与触摸目标高度。
- v16.0 阶段4（2026-12-25）：分类/地区/学生身份筛选、过期标记沉底与即将过期提示、搜索无结果相近推荐、收藏/复制等 toast 轻提示、首页主要内容静态写入 HTML。
- v15.0 阶段3（2026-12-25）：导航收 5 项（AI/学习/福利/工具/更多下拉），首页重排为定位+搜索→分类→精选→最新→即将过期，收藏并入我的资源库、发现并入全部资源（旧网址跳转），页脚一行作者信息。
