// Pikerty Blog — 9 languages, theme, search, progress, share
// No external libraries: all of this file lives in the GitHub repo.
// Homepage UI text lives in I18N below; article pages are zh + en in the page itself.
(function () {
  var LANGS = [
    { code: 'zh', label: '中文（简体）', htmlLang: 'zh-CN' },
    { code: 'en', label: 'English', htmlLang: 'en' },
    { code: 'es', label: 'Español', htmlLang: 'es' },
    { code: 'ja', label: '日本語', htmlLang: 'ja' },
    { code: 'yue', label: '粵語', htmlLang: 'zh-HK' },
    { code: 'ko', label: '한국어', htmlLang: 'ko' },
    { code: 'fr', label: 'Français', htmlLang: 'fr' },
    { code: 'ru', label: 'Русский', htmlLang: 'ru' },
    { code: 'de', label: 'Deutsch', htmlLang: 'de' }
  ];
  var I18N = {
    zh: {
      'nav.latest': '最新文章', 'nav.archive': '归档', 'nav.guide': '外网指南', 'nav.projects': '项目作品', 'nav.research': '前沿科研', 'nav.about': '关于我',
      'hero.eyebrow': 'AI · 游戏 · 实用指南', 'hero.title': '把学到的、做过的，慢慢记下来。',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': '这里是 Pikerty 的个人站：AI 工具与技能、独立游戏、实用指南、前沿科研和旅行视频。能玩的直接玩，能用的直接拿。',
      'hero.cta1': '开始阅读', 'hero.cta2': '关于我',
      'filter.all': '全部', 'filter.learning': '学习', 'filter.tech': '技术', 'filter.travel': '旅行', 'filter.life': '生活',
      'featured.title': '《霓虹潮汐 Neon Tide》：深海霓虹竞技场，点开就能玩',
      'featured.desc': '60 秒一轮潮汐、12 种武器、每 5 波一个 Boss。已上线 OpenGame 与 TapTap 试玩，浏览器里直接开打。',
      'latest.title': '最新文章', 'latest.sub': '按时间倒序，先看最新的。',
      'card.whv.title': '打工度假签怎么选：澳洲 462 vs 新西兰',
      'card.whv.desc': '语言、存款、报名方式完全不一样。澳洲是抽签，新西兰是抢号，2026 年两边都已经满了。',
      'card.ai.title': '把 AI 恋爱伴侣部署到 Render：免费路线走通了，也卡住了',
      'card.ai.desc': '从 Railway 到 Render，从 Gemini 到 Groq + OpenRouter。部署成功了，聊天还没通，卡在免费模型的密钥上。',
      'card.travel.title': '第一人称美国旅行视频：从办美签开始',
      'card.travel.desc': '已做了三个场景：办美签、纽约时代广场、洛杉矶机场。要的是真实手机拍摄的感觉，不是影棚精修。',
      'card.games.title': '小游戏与互动作品：30 秒就能上手的那种',
      'card.games.desc': '竖屏小游戏、互动短剧、趣味测评——为刷到就能玩而做，抖音小站与小红书同步更新。',
      'card.guide.title': '外网导航与文化词典：从哪里看、词是什么意思',
      'card.guide.desc': 'X、Reddit、SpaceX、Hacker News……先知道去哪看，再看懂别人在说什么。',
      'card.tools.title': 'AI 工具与开源项目：我实际在用的那一套',
      'card.tools.desc': '从技能库到自动化工作流，都是真正在跑的东西。点开 GitHub 看项目与代码。',
      'archive.title': '归档', 'archive.sub': '按月份整理，方便回头找。',
      'about.title': '关于 Pikerty',
      'about.desc': '成都文理学院，大数据管理与应用，2027 届。我做独立游戏和 AI 工具，把做过的东西整理成对访客有用的入口：能玩的游戏、能用的指南、值得读的研究。',
      'search.placeholder': '搜索文章…  Search posts…', 'search.empty': '没有找到相关文章，换个关键词试试。', 'search.engines': '站外搜索：',
      'research.title': '前沿科研',
      'research.sub': '来自 Nature、Science 等期刊的最新研究，按领域分，点击卡片直接读原文。',
      'research.all': '全部',
      'research.space': '太空天文',
      'research.ai': '人工智能',
      'research.bio': '生物医学',
      'research.climate': '气候环境',
      'research.more': '浏览更多',
      'research.physics': '物理',
      'research.by-field': '按领域：',
      'research.by-region': '按地区：',
      'region.all': '全部地区',
      'region.cn': '中国',
      'region.us': '美国',
      'region.eu': '欧洲',
      'region.jp': '日本',
      'region.kr': '韩国',
      'region.other': '其他地区',
      'search.count': '找到 {n} 条结果',
      'research.empty': '这个组合下没有文章，换个领域或地区试试。',
      'research.reset': '显示全部',
      'theme.dark': '夜间模式', 'theme.light': '浅色模式'
    },
    en: {
      'nav.latest': 'Latest', 'nav.archive': 'Archive', 'nav.guide': 'Internet Guide', 'nav.projects': 'Projects', 'nav.research': 'Research Frontiers', 'nav.about': 'About',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': 'Write down what I learn and what I make, slowly.',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': 'Start Reading', 'hero.cta2': 'About Me',
      'filter.all': 'All', 'filter.learning': 'Learning', 'filter.tech': 'Tech', 'filter.travel': 'Travel', 'filter.life': 'Life',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': 'Latest Posts', 'latest.sub': 'Newest first.',
      'card.whv.title': 'Working Holiday Visa: Australia 462 vs New Zealand',
      'card.whv.desc': 'Language, savings and how to apply are all different. Australia is a ballot, New Zealand is first-come — and both 2026 rounds are already full.',
      'card.ai.title': 'Deploying AI Romance to Render: the free route worked — and got stuck',
      'card.ai.desc': "From Railway to Render, from Gemini to Groq + OpenRouter. Deployment succeeded, but chat still doesn't work — stuck on a free-model API key.",
      'card.travel.title': 'First-Person US Travel Videos: Starting with the Visa',
      'card.travel.desc': 'Three scenes so far: the US visa, Times Square, and LAX. The look I want is a real phone camera — not studio-polished footage.',
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': 'A Guide to the Foreign Internet & Its Slang: Where to Look, What It Means',
      'card.guide.desc': 'X, Reddit, SpaceX, Hacker News… first know where to look, then understand what people are saying.',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': 'Archive', 'archive.sub': 'Grouped by month, so older posts are easy to find.',
      'about.title': 'About Pikerty',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': 'Search posts…', 'search.empty': 'No posts found — try another keyword.', 'search.engines': 'Search the web:',
      'research.title': 'Research Frontiers',
      'research.sub': 'Latest research from Nature, Science and more, grouped by field — tap a card to read the original.',
      'research.all': 'All',
      'research.space': 'Space & Astronomy',
      'research.ai': 'Artificial Intelligence',
      'research.bio': 'Biomedicine',
      'research.climate': 'Climate & Environment',
      'research.more': 'Browse more',
      'research.physics': 'Physics',
      'research.by-field': 'By field:',
      'research.by-region': 'By region:',
      'region.all': 'All regions',
      'region.cn': 'China',
      'region.us': 'United States',
      'region.eu': 'Europe',
      'region.jp': 'Japan',
      'region.kr': 'South Korea',
      'region.other': 'Other regions',
      'search.count': '{n} results found',
      'research.empty': 'No articles match this combination — try another field or region.',
      'research.reset': 'Show all',
      'theme.dark': 'Dark Mode', 'theme.light': 'Light Mode'
    },
    es: {
      'nav.latest': 'Últimos', 'nav.archive': 'Archivo', 'nav.guide': 'Guía de internet', 'nav.projects': 'Projects', 'nav.research': 'Fronteras de la ciencia', 'nav.about': 'Sobre mí',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': 'Escribe lo que aprendes y lo que haces, poco a poco.',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': 'Empezar a leer', 'hero.cta2': 'Sobre mí',
      'filter.all': 'Todo', 'filter.learning': 'Aprendizaje', 'filter.tech': 'Tecnología', 'filter.travel': 'Viajes', 'filter.life': 'Vida',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': 'Últimas entradas', 'latest.sub': 'Las más recientes primero.',
      'card.whv.title': 'Working Holiday: Australia 462 o Nueva Zelanda',
      'card.whv.desc': 'Idioma, ahorros y forma de solicitarlo son totalmente distintos. Australia es un sorteo; Nueva Zelanda, por orden de llegada. Las plazas de 2026 ya están llenas.',
      'card.ai.title': 'Desplegar AI Romance en Render: la ruta gratuita funcionó, y se atascó',
      'card.ai.desc': 'De Railway a Render, de Gemini a Groq + OpenRouter. El despliegue funcionó, pero el chat aún no: falta una clave de modelo gratuita.',
      'card.travel.title': 'Vídeos de viaje por EE. UU. en primera persona: empezando por el visado',
      'card.travel.desc': 'Tres escenas hasta ahora: el visado, Times Square y LAX. Quiero el aspecto de una cámara de móvil real, no de estudio.',
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': 'Guía de internet y su jerga: dónde mirar y qué significa',
      'card.guide.desc': 'X, Reddit, SpaceX, Hacker News… primero saber dónde mirar y luego entender lo que dice la gente.',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': 'Archivo', 'archive.sub': 'Por meses, para encontrar entradas antiguas.',
      'about.title': 'Sobre Pikerty',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': 'Buscar entradas…', 'search.empty': 'No se encontraron entradas. Prueba otra palabra.', 'search.engines': 'Buscar en la web:',
      'research.title': 'Fronteras de la ciencia',
      'research.sub': 'Investigación reciente de Nature, Science y más, por campo: toca una tarjeta para leer el original.',
      'research.all': 'Todo',
      'research.space': 'Espacio y astronomía',
      'research.ai': 'Inteligencia artificial',
      'research.bio': 'Biomedicina',
      'research.climate': 'Clima y medio ambiente',
      'research.more': 'Ver más',
      'research.physics': 'Física',
      'research.by-field': 'Por campo:',
      'research.by-region': 'Por región:',
      'region.all': 'Todas las regiones',
      'region.cn': 'China',
      'region.us': 'Estados Unidos',
      'region.eu': 'Europa',
      'region.jp': 'Japón',
      'region.kr': 'Corea del Sur',
      'region.other': 'Otras regiones',
      'search.count': '{n} resultados',
      'research.empty': 'Ningún artículo coincide con esta combinación. Prueba otro campo o región.',
      'research.reset': 'Mostrar todo',
      'theme.dark': 'Modo oscuro', 'theme.light': 'Modo claro'
    },
    ja: {
      'nav.latest': '最新記事', 'nav.archive': 'アーカイブ', 'nav.guide': '海外ネットガイド', 'nav.projects': 'Projects', 'nav.research': '最先端の研究', 'nav.about': '私について',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': '学んだこと、やったことを、少しずつ書き留める。',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': '読み始める', 'hero.cta2': '私について',
      'filter.all': 'すべて', 'filter.learning': '学習', 'filter.tech': '技術', 'filter.travel': '旅行', 'filter.life': '生活',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': '最新記事', 'latest.sub': '新しい順に表示します。',
      'card.whv.title': 'ワーキングホリデーはどっち？オーストラリア462 vs ニュージーランド',
      'card.whv.desc': '言語、貯金、申し込み方法がまったく違います。オーストラリアは抽選、ニュージーランドは先着順。2026年分はどちらも満員です。',
      'card.ai.title': 'AI恋愛パートナーをRenderにデプロイ：無料ルートは通った、でも止まった',
      'card.ai.desc': 'RailwayからRenderへ、GeminiからGroq + OpenRouterへ。デプロイは成功したが、チャットはまだ動かない。無料モデルのキーで止まっている。',
      'card.travel.title': '一人称アメリカ旅行動画：ビザ申請からスタート',
      'card.travel.desc': '3シーン完成：ビザ申請、タイムズスクエア、LAX。本物のスマホカメラの質感がほしい。スタジオ仕上げではない。',
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': '海外ネットとスラングのガイド：どこで見るか、何を意味するか',
      'card.guide.desc': 'X、Reddit、SpaceX、Hacker News……まずどこを見るかを知って、それから人々の言葉を理解する。',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': 'アーカイブ', 'archive.sub': '月ごとに整理して、過去の記事を探しやすく。',
      'about.title': 'Pikertyについて',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': '記事を検索…', 'search.empty': '記事が見つかりませんでした。別の言葉で試してください。', 'search.engines': 'ウェブで検索：',
      'research.title': '最先端の研究',
      'research.sub': 'Nature、Science などの最新研究を分野別に。カードをタップして原文を読む。',
      'research.all': 'すべて',
      'research.space': '宇宙・天文',
      'research.ai': '人工知能',
      'research.bio': '生物医学',
      'research.climate': '気候・環境',
      'research.more': 'もっと見る',
      'research.physics': '物理学',
      'research.by-field': '分野別：',
      'research.by-region': '地域別：',
      'region.all': 'すべての地域',
      'region.cn': '中国',
      'region.us': 'アメリカ',
      'region.eu': 'ヨーロッパ',
      'region.jp': '日本',
      'region.kr': '韓国',
      'region.other': 'その他の地域',
      'search.count': '{n} 件の結果',
      'research.empty': 'この組み合わせに合う記事がありません。別の分野や地域を試してください。',
      'research.reset': 'すべて表示',
      'theme.dark': 'ダークモード', 'theme.light': 'ライトモード'
    },
    yue: {
      'nav.latest': '最新文章', 'nav.archive': '歸檔', 'nav.guide': '外網指南', 'nav.projects': 'Projects', 'nav.research': '前沿科研', 'nav.about': '關於我',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': '將學到嘅、做過嘅，慢慢記低。',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': '開始睇', 'hero.cta2': '關於我',
      'filter.all': '全部', 'filter.learning': '學習', 'filter.tech': '技術', 'filter.travel': '旅行', 'filter.life': '生活',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': '最新文章', 'latest.sub': '按時間倒序，最新嘅先。',
      'card.whv.title': '打工度假簽點揀：澳洲 462 vs 新西蘭',
      'card.whv.desc': '語言、存款、報名方法完全唔同。澳洲係抽籤，新西蘭係搶位，2026 年兩邊都滿晒。',
      'card.ai.title': '將 AI 戀愛伴侶部署去 Render：免費路線行得通，但卡住咗',
      'card.ai.desc': '由 Railway 去 Render，由 Gemini 去 Groq + OpenRouter。部署成功咗，但傾偈仲未得，卡喺免費模型嘅 key 度。',
      'card.travel.title': '第一身美國旅行片：由辦美簽開始',
      'card.travel.desc': '已經做咗三個場景：辦美簽、紐約時代廣場、洛杉磯機場。想要真實手機拍攝嘅感覺，唔係影棚精修。',
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': '外網導航同文化詞典：去邊度睇、啲詞係咩意思',
      'card.guide.desc': 'X、Reddit、SpaceX、Hacker News……先知去邊度睇，再睇得明人哋講咩。',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': '歸檔', 'archive.sub': '按月份整理，方便搵返。',
      'about.title': '關於 Pikerty',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': '搜尋文章…', 'search.empty': '搵唔到相關文章，試下另一個關鍵詞。', 'search.engines': '喺網上搜尋：',
      'research.title': '前沿科研',
      'research.sub': '嚟自 Nature、Science 等期刊嘅最新研究，按領域分，撳卡片直接睇原文。',
      'research.all': '全部',
      'research.space': '太空天文',
      'research.ai': '人工智能',
      'research.bio': '生物醫學',
      'research.climate': '氣候環境',
      'research.more': '瀏覽更多',
      'research.physics': '物理',
      'research.by-field': '按領域：',
      'research.by-region': '按地區：',
      'region.all': '全部地區',
      'region.cn': '中國',
      'region.us': '美國',
      'region.eu': '歐洲',
      'region.jp': '日本',
      'region.kr': '韓國',
      'region.other': '其他地區',
      'search.count': '搵到 {n} 條結果',
      'research.empty': '呢個組合冇文章，試下另一個領域或者地區。',
      'research.reset': '顯示全部',
      'theme.dark': '夜間模式', 'theme.light': '日間模式'
    },
    ko: {
      'nav.latest': '최신 글', 'nav.archive': '아카이브', 'nav.guide': '해외 인터넷 가이드', 'nav.projects': 'Projects', 'nav.research': '최첨단 연구', 'nav.about': '소개',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': '배운 것, 해낸 것을 천천히 기록하기.',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': '읽기 시작', 'hero.cta2': '소개',
      'filter.all': '전체', 'filter.learning': '학습', 'filter.tech': '기술', 'filter.travel': '여행', 'filter.life': '생활',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': '최신 글', 'latest.sub': '최신순으로 보기.',
      'card.whv.title': '워킹홀리데이 비자, 어느 쪽? 호주 462 vs 뉴질랜드',
      'card.whv.desc': '언어, 저축, 신청 방법이 완전히 다릅니다. 호주는 추첨, 뉴질랜드는 선착순. 2026년은 양쪽 다 마감됐습니다.',
      'card.ai.title': 'AI 연애 파트너를 Render에 배포하기: 무료 경로는 통했지만, 막혔습니다',
      'card.ai.desc': 'Railway에서 Render로, Gemini에서 Groq + OpenRouter로. 배포는 성공했지만 채팅은 아직 안 됩니다. 무료 모델 키에서 막혔습니다.',
      'card.travel.title': '1인칭 미국 여행 영상: 비자 신청부터 시작',
      'card.travel.desc': '세 장면 완료: 비자 신청, 타임스퀘어, LAX. 스튜디오가 아닌 진짜 휴대폰 카메라 느낌을 원합니다.',
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': '해외 인터넷과 속어 가이드: 어디서 보고, 무슨 뜻인지',
      'card.guide.desc': 'X, Reddit, SpaceX, Hacker News… 먼저 어디서 볼지 알고, 사람들이 무슨 말을 하는지 이해하기.',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': '아카이브', 'archive.sub': '월별로 정리해 예전 글을 찾기 쉽게.',
      'about.title': 'Pikerty 소개',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': '글 검색…', 'search.empty': '글을 찾을 수 없습니다. 다른 키워드로 시도해 보세요.', 'search.engines': '웹에서 검색:',
      'research.title': '최첨단 연구',
      'research.sub': 'Nature, Science 등 저널의 최신 연구를 분야별로 — 카드를 눌러 원문 읽기.',
      'research.all': '전체',
      'research.space': '우주·천문',
      'research.ai': '인공지능',
      'research.bio': '생명의학',
      'research.climate': '기후·환경',
      'research.more': '더 보기',
      'research.physics': '물리학',
      'research.by-field': '분야별:',
      'research.by-region': '지역별:',
      'region.all': '모든 지역',
      'region.cn': '중국',
      'region.us': '미국',
      'region.eu': '유럽',
      'region.jp': '일본',
      'region.kr': '한국',
      'region.other': '기타 지역',
      'search.count': '{n}개의 결과',
      'research.empty': '이 조합에 맞는 글이 없습니다. 다른 분야나 지역을 시도해 보세요.',
      'research.reset': '전체 보기',
      'theme.dark': '다크 모드', 'theme.light': '라이트 모드'
    },
    fr: {
      'nav.latest': 'Derniers articles', 'nav.archive': 'Archives', 'nav.guide': 'Guide du web', 'nav.projects': 'Projects', 'nav.research': 'Recherche de pointe', 'nav.about': 'À propos',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': "Note, petit à petit, ce que j'apprends et ce que je fais.",
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': 'Commencer à lire', 'hero.cta2': 'À propos',
      'filter.all': 'Tout', 'filter.learning': 'Apprentissage', 'filter.tech': 'Tech', 'filter.travel': 'Voyage', 'filter.life': 'Vie',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': 'Derniers articles', 'latest.sub': "Les plus récents d'abord.",
      'card.whv.title': 'Visa vacances-travail : Australie 462 ou Nouvelle-Zélande ?',
      'card.whv.desc': "Langue, épargne et candidature sont très différentes. L'Australie, c'est un tirage au sort ; la Nouvelle-Zélande, premier arrivé, premier servi. Les places 2026 sont déjà pleines.",
      'card.ai.title': 'Déployer AI Romance sur Render : la voie gratuite a marché — et s’est bloquée',
      'card.ai.desc': "De Railway à Render, de Gemini à Groq + OpenRouter. Le déploiement a réussi, mais le chat ne marche pas encore : il bloque sur la clé du modèle gratuit.",
      'card.travel.title': 'Vidéos de voyage aux États-Unis à la première personne : on commence par le visa',
      'card.travel.desc': "Trois scènes pour l'instant : le visa, Times Square et LAX. Je veux l'aspect d'une vraie caméra de téléphone, pas un rendu studio.",
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': 'Guide du web étranger et de son argot : où regarder, ce que ça veut dire',
      'card.guide.desc': 'X, Reddit, SpaceX, Hacker News… d’abord savoir où regarder, puis comprendre ce que les gens disent.',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': 'Archives', 'archive.sub': 'Par mois, pour retrouver les anciens articles.',
      'about.title': 'À propos de Pikerty',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': 'Rechercher un article…', 'search.empty': 'Aucun article trouvé. Essaie un autre mot-clé.', 'search.engines': 'Rechercher sur le web :',
      'research.title': 'Recherche de pointe',
      'research.sub': 'Les dernières recherches de Nature, Science et plus, par domaine : touchez une carte pour lire l’original.',
      'research.all': 'Tout',
      'research.space': 'Espace et astronomie',
      'research.ai': 'Intelligence artificielle',
      'research.bio': 'Biomédecine',
      'research.climate': 'Climat et environnement',
      'research.more': 'Voir plus',
      'research.physics': 'Physique',
      'research.by-field': 'Par domaine :',
      'research.by-region': 'Par région :',
      'region.all': 'Toutes les régions',
      'region.cn': 'Chine',
      'region.us': 'États-Unis',
      'region.eu': 'Europe',
      'region.jp': 'Japon',
      'region.kr': 'Corée du Sud',
      'region.other': 'Autres régions',
      'search.count': '{n} résultats',
      'research.empty': 'Aucun article ne correspond à cette combinaison. Essaie un autre domaine ou une autre région.',
      'research.reset': 'Tout afficher',
      'theme.dark': 'Mode sombre', 'theme.light': 'Mode clair'
    },
    ru: {
      'nav.latest': 'Последние записи', 'nav.archive': 'Архив', 'nav.guide': 'Гид по интернету', 'nav.projects': 'Projects', 'nav.research': 'Передовые исследования', 'nav.about': 'Обо мне',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': 'Записывай понемногу то, что учишь и делаешь.',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': 'Начать чтение', 'hero.cta2': 'Обо мне',
      'filter.all': 'Все', 'filter.learning': 'Учёба', 'filter.tech': 'Технологии', 'filter.travel': 'Путешествия', 'filter.life': 'Жизнь',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': 'Последние записи', 'latest.sub': 'Сначала новые.',
      'card.whv.title': 'Working Holiday: Австралия 462 или Новая Зеландия?',
      'card.whv.desc': 'Язык, сбережения и способ подачи совсем разные. Австралия — лотерея, Новая Зеландия — кто раньше, тот и успел. Места на 2026 год уже заняты.',
      'card.ai.title': 'Развёртывание AI Romance на Render: бесплатный путь сработал — и застрял',
      'card.ai.desc': 'От Railway к Render, от Gemini к Groq + OpenRouter. Развёртывание удалось, но чат пока не работает: всё упирается в ключ бесплатной модели.',
      'card.travel.title': 'Видео о США от первого лица: начнём с визы',
      'card.travel.desc': 'Три сцены готовы: виза, Таймс-сквер и LAX. Хочу вид настоящей камеры телефона, а не студийную обработку.',
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': 'Гид по зарубежному интернету и его сленгу: где смотреть и что это значит',
      'card.guide.desc': 'X, Reddit, SpaceX, Hacker News… сначала узнай, где смотреть, а потом пойми, о чём говорят люди.',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': 'Архив', 'archive.sub': 'По месяцам, чтобы было легко найти старые записи.',
      'about.title': 'О Pikerty',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': 'Поиск записей…', 'search.empty': 'Ничего не найдено. Попробуйте другое слово.', 'search.engines': 'Поиск в интернете:',
      'research.title': 'Передовые исследования',
      'research.sub': 'Новейшие исследования из Nature, Science и других журналов, по областям — нажмите на карточку, чтобы прочитать оригинал.',
      'research.all': 'Все',
      'research.space': 'Космос и астрономия',
      'research.ai': 'Искусственный интеллект',
      'research.bio': 'Биомедицина',
      'research.climate': 'Климат и окружающая среда',
      'research.more': 'Ещё',
      'research.physics': 'Физика',
      'research.by-field': 'По областям:',
      'research.by-region': 'По регионам:',
      'region.all': 'Все регионы',
      'region.cn': 'Китай',
      'region.us': 'США',
      'region.eu': 'Европа',
      'region.jp': 'Япония',
      'region.kr': 'Южная Корея',
      'region.other': 'Другие регионы',
      'search.count': 'Найдено: {n}',
      'research.empty': 'По этой комбинации статей нет — попробуйте другую область или регион.',
      'research.reset': 'Показать все',
      'theme.dark': 'Тёмная тема', 'theme.light': 'Светлая тема'
    },
    de: {
      'nav.latest': 'Neueste Beiträge', 'nav.archive': 'Archiv', 'nav.guide': 'Internet-Guide', 'nav.projects': 'Projects', 'nav.research': 'Spitzenforschung', 'nav.about': 'Über mich',
      'hero.eyebrow': 'AI · Games · Guides', 'hero.title': 'Schreib langsam auf, was du lernst und was du machst.',
      'hero.subtitle': 'AI tools, indie games and guides you can actually use.',
      'hero.desc': "Pikerty's personal site: AI tools and skills, indie games, practical guides, research frontiers and travel videos. Play what is playable, use what is useful.",
      'hero.cta1': 'Lesen beginnen', 'hero.cta2': 'Über mich',
      'filter.all': 'Alle', 'filter.learning': 'Lernen', 'filter.tech': 'Technik', 'filter.travel': 'Reisen', 'filter.life': 'Leben',
      'featured.title': 'Neon Tide: a deep-sea neon arena, playable in your browser',
      'featured.desc': '60-second tides, 12 weapons, a boss every 5 waves. Live on OpenGame and TapTap trial — just click and play.',
      'latest.title': 'Neueste Beiträge', 'latest.sub': 'Neueste zuerst.',
      'card.whv.title': 'Working-Holiday-Visum: Australien 462 oder Neuseeland?',
      'card.whv.desc': 'Sprache, Ersparnisse und Bewerbung sind ganz unterschiedlich. Australien ist eine Verlosung, Neuseeland gilt nach dem Prinzip „wer zuerst kommt". Die Plätze für 2026 sind schon voll.',
      'card.ai.title': 'AI Romance auf Render deployen: Der kostenlose Weg hat funktioniert — und ist stecken geblieben',
      'card.ai.desc': 'Von Railway zu Render, von Gemini zu Groq + OpenRouter. Das Deployment hat geklappt, aber der Chat läuft noch nicht: Es hängt am Schlüssel für das kostenlose Modell.',
      'card.travel.title': 'USA-Reisevideos aus der Ich-Perspektive: Los geht’s mit dem Visum',
      'card.travel.desc': 'Drei Szenen bisher: Visum, Times Square und LAX. Ich will den Look einer echten Handykamera, kein Studio-Finish.',
      'card.games.title': 'Mini-games and interactive pieces: 30 seconds to fun',
      'card.games.desc': 'Vertical mini-games, interactive stories and quizzes, built to play the moment you scroll to them.',
      'card.guide.title': 'Guide zum ausländischen Internet und seinem Slang: Wo man hinschaut, was es bedeutet',
      'card.guide.desc': 'X, Reddit, SpaceX, Hacker News… erst wissen, wo man hinschaut, dann verstehen, was die Leute sagen.',
      'card.tools.title': 'AI tools and open-source projects I actually run',
      'card.tools.desc': 'From a skill library to automation workflows — all in daily use. See the projects on GitHub.',
      'archive.title': 'Archiv', 'archive.sub': 'Nach Monaten geordnet, damit ältere Beiträge leicht zu finden sind.',
      'about.title': 'Über Pikerty',
      'about.desc': 'Chengdu Wenli College, Big Data Management and Application, class of 2027. I build indie games and AI tools, and turn what I make into useful entrances for visitors.',
      'search.placeholder': 'Beiträge suchen…', 'search.empty': 'Keine Beiträge gefunden. Versuch ein anderes Stichwort.', 'search.engines': 'Im Web suchen:',
      'research.title': 'Spitzenforschung',
      'research.sub': 'Neueste Forschung aus Nature, Science und mehr, nach Bereichen sortiert — Karte antippen, um das Original zu lesen.',
      'research.all': 'Alle',
      'research.space': 'Weltraum & Astronomie',
      'research.ai': 'Künstliche Intelligenz',
      'research.bio': 'Biomedizin',
      'research.climate': 'Klima & Umwelt',
      'research.more': 'Mehr ansehen',
      'research.physics': 'Physik',
      'research.by-field': 'Nach Bereich:',
      'research.by-region': 'Nach Region:',
      'region.all': 'Alle Regionen',
      'region.cn': 'China',
      'region.us': 'USA',
      'region.eu': 'Europa',
      'region.jp': 'Japan',
      'region.kr': 'Südkorea',
      'region.other': 'Andere Regionen',
      'search.count': '{n} Ergebnisse',
      'research.empty': 'Keine Artikel für diese Kombination — versuch einen anderen Bereich oder eine andere Region.',
      'research.reset': 'Alle anzeigen',
      'theme.dark': 'Dunkelmodus', 'theme.light': 'Hellmodus'
    }
  };
  var currentLang = 'zh';
  try { currentLang = localStorage.getItem('pikerty-lang') || 'zh'; } catch (e) {}
  if (!I18N[currentLang]) currentLang = 'zh';
  function langMeta(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }
  function t(key) {
    var d = I18N[currentLang] || I18N.zh;
    return d[key] || I18N.zh[key] || '';
  }
  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : 'zh';
    document.documentElement.lang = langMeta(currentLang).htmlLang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    var inp = document.getElementById('searchInput');
    if (inp) inp.placeholder = t('search.placeholder');
    document.querySelectorAll('.lang-option').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === currentLang);
      var check = b.querySelector('.check');
      if (check) check.textContent = b.getAttribute('data-lang') === currentLang ? '✓' : '';
    });
    renderToday();
    if (typeof rMore !== 'undefined' && rMore) {
      var activeChip = document.querySelector('#researchFilters .chip.active');
      var moreText2 = rMore.querySelector('[data-i18n="research.more"]');
      if (activeChip && moreText2) moreText2.textContent = t('research.more') + ' · ' + activeChip.textContent.trim();
    }
    updateThemeBtn();
    try { localStorage.setItem('pikerty-lang', currentLang); } catch (e) {}
  }
  // Today's date, formatted in the current language
  function renderToday() {
    var el = document.getElementById('todayDate');
    if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat(langMeta(currentLang).htmlLang, {
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
      }).format(new Date());
    } catch (e) {
      el.textContent = new Date().toLocaleDateString();
    }
  }
  // Language dropdown (globe icon)
  var langBtn = document.getElementById('langBtn');
  var langDropdown = document.getElementById('langDropdown');
  function setLangMenu(open) {
    if (langDropdown) langDropdown.hidden = !open;
  }
  if (langBtn) langBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setLangMenu(!langDropdown || langDropdown.hidden);
  });
  document.querySelectorAll('.lang-option').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang'));
      setLangMenu(false);
    });
  });
  document.addEventListener('click', function () { setLangMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setLangMenu(false);
  });

  // --- Dark mode: saved choice wins, otherwise follow the system ---
  var themeBtn = document.getElementById('themeBtn');
  function updateThemeBtn() {
    if (!themeBtn) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? t('theme.light') : t('theme.dark');
  }
  function setTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    document.documentElement.classList.add('theme-anim');
    clearTimeout(setTheme._timer);
    setTheme._timer = setTimeout(function () {
      document.documentElement.classList.remove('theme-anim');
    }, 650);
    try { localStorage.setItem('pikerty-theme', mode); } catch (e) {}
    updateThemeBtn();
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('pikerty-theme'); } catch (e) {}
  if (!savedTheme) {
    savedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  setTheme(savedTheme);
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });
  applyLang(currentLang);

  // --- Top search: magnifier in the nav opens a panel under it ---
  var searchToggle = document.getElementById('searchToggle');
  var searchPanel = document.getElementById('searchPanel');
  var searchClose = document.getElementById('searchClose');
  function setSearch(open) {
    if (!searchPanel) return;
    searchPanel.hidden = !open;
    if (open) {
      var inp2 = document.getElementById('searchInput');
      if (inp2) inp2.focus();
    }
  }
  if (searchToggle) searchToggle.addEventListener('click', function () {
    setSearch(!searchPanel || searchPanel.hidden);
  });
  if (searchClose) searchClose.addEventListener('click', function () { setSearch(false); });
  // External search engines: type a keyword, tap an engine, open its results in a new tab
  var ENGINES = {
    google: 'https://www.google.com/search?q=',
    bing: 'https://www.bing.com/search?q=',
    baidu: 'https://www.baidu.com/s?wd=',
    sohu: 'https://search.sohu.com/?keyword='
  };
  document.querySelectorAll('.engine-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = searchInput ? searchInput.value.trim() : '';
      var base2 = ENGINES[b.getAttribute('data-engine')] || ENGINES.google;
      window.open(q ? base2 + encodeURIComponent(q) : base2.replace(/[^/]+$/, ''), '_blank', 'noopener');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setSearch(false);
  });

  // --- Search + category filter (homepage) ---
  var searchInput = document.getElementById('searchInput');
  var searchEmpty = document.getElementById('searchEmpty');
  var searchCount = document.getElementById('searchCount');
  // Press "/" anywhere (outside inputs) to open search
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      setSearch(true);
    }
  });
  var chips = document.querySelectorAll('#filters .chip');
  var cards = document.querySelectorAll('[data-cat]');
  var activeFilter = 'all';
  function applyFilters() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visible = 0;
    cards.forEach(function (card) {
      var catOk = activeFilter === 'all' || card.getAttribute('data-cat') === activeFilter;
      var textOk = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      var show = catOk && textOk;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    var featured = document.querySelector('.featured');
    if (featured) {
      var fOk = (activeFilter === 'all' || featured.getAttribute('data-cat') === activeFilter) &&
        (!q || featured.textContent.toLowerCase().indexOf(q) !== -1);
      featured.style.display = fOk ? '' : 'none';
      if (fOk) visible++;
    }
    // Internal search also covers research cards
    var rVisible = 0;
    document.querySelectorAll('[data-rfield]').forEach(function (card) {
      var textOk = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      var fieldOk = activeRField === 'all' || card.getAttribute('data-rfield') === activeRField;
      var regionOk = activeRRegion === 'all' || card.getAttribute('data-region') === activeRRegion;
      var show = textOk && fieldOk && regionOk;
      card.style.display = show ? '' : 'none';
      if (show) rVisible++;
    });
    var total = visible + rVisible;
    if (searchEmpty) searchEmpty.hidden = total !== 0;
    if (searchCount) {
      if (q) {
        searchCount.hidden = false;
        searchCount.textContent = t('search.count').replace('{n}', String(total));
      } else {
        searchCount.hidden = true;
      }
    }
  }
  if (searchInput) searchInput.addEventListener('input', applyFilters);
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      activeFilter = chip.getAttribute('data-filter');
      applyFilters();
    });
  });
  // --- Research section: filter by field, "browse more" follows the active field ---
  var rChips = document.querySelectorAll('#researchFilters .chip');
  var rCards = document.querySelectorAll('[data-rfield]');
  var rMore = document.getElementById('researchMore');
  var R_MORE_URLS = {
    all: 'https://www.nature.com/latest-research',
    space: 'https://www.nature.com/search?q=astronomy',
    ai: 'https://www.nature.com/search?q=artificial%20intelligence',
    bio: 'https://www.nature.com/search?q=medicine',
    climate: 'https://www.nature.com/search?q=climate%20change'
  };
  var activeRField = 'all';
  var activeRRegion = 'all';
  function applyResearchFilter(field, region) {
    if (field) activeRField = field;
    if (region) activeRRegion = region;
    field = activeRField;
    var shown = 0;
    rCards.forEach(function (card) {
      var fieldOk = activeRField === 'all' || card.getAttribute('data-rfield') === activeRField;
      var regionOk = activeRRegion === 'all' || card.getAttribute('data-region') === activeRRegion;
      var show = fieldOk && regionOk;
      card.style.display = show ? '' : 'none';
      if (show) {
        shown++;
        card.classList.remove('r-anim');
        void card.offsetWidth;
        card.classList.add('r-anim');
      }
    });
    var rEmpty = document.getElementById('researchEmpty');
    if (rEmpty) rEmpty.hidden = shown !== 0;
    if (rMore) {
      rMore.href = R_MORE_URLS[field] || R_MORE_URLS.all;
      var label = document.querySelector('#researchFilters .chip[data-rfilter="' + field + '"]');
      var moreText = rMore.querySelector('[data-i18n="research.more"]');
      if (moreText && label) moreText.textContent = t('research.more') + ' · ' + label.textContent.trim();
    }
  }
  rChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      rChips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      applyResearchFilter(chip.getAttribute('data-rfilter'), null);
    });
  });
  var rRegionChips = document.querySelectorAll('#researchRegions .chip');
  rRegionChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      rRegionChips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      applyResearchFilter(null, chip.getAttribute('data-region-filter'));
    });
  });
  var rReset = document.getElementById('researchReset');
  if (rReset) rReset.addEventListener('click', function () {
    rChips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-rfilter') === 'all'); });
    rRegionChips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-region-filter') === 'all'); });
    applyResearchFilter('all', 'all');
  });
  applyResearchFilter('all', 'all');

  // --- Scroll reveal (Apple style): 1s slow ease-out, systematic stagger ---
  var revealEls = document.querySelectorAll('.featured, .card, .about, .archive, .section-title, .section-sub, .article h2, .article p, .article ul, .article .note');
  revealEls.forEach(function (el) {
    el.classList.add('reveal');
    var siblings = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal') || c === el; }) : [];
    var idx = siblings.indexOf(el);
    el.setAttribute('data-delay', String(Math.max(0, Math.min(3, idx))));
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // --- Reading progress + hero parallax, smoothed with requestAnimationFrame ---
  var bar = document.getElementById('progressBar');
  var toTop = document.getElementById('toTop');
  var hero = document.querySelector('.hero');
  var targetY = window.scrollY || 0, smoothY = targetY, rafId = null;
  function tick() {
    rafId = null;
    smoothY += (targetY - smoothY) * 0.14;
    if (Math.abs(targetY - smoothY) < 0.1) smoothY = targetY;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.max(0, Math.min(1, smoothY / max)) : 0) + ')';
    if (toTop) toTop.classList.toggle('show', smoothY > 600);
    if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var prog = Math.max(0, Math.min(1, smoothY / Math.max(1, hero.offsetHeight)));
      hero.style.transform = 'translate3d(0,' + (prog * 48).toFixed(1) + 'px,0) scale(' + (1 - prog * 0.05).toFixed(3) + ')';
      hero.style.opacity = String((1 - prog * 0.55).toFixed(3));
    }
    if (smoothY !== targetY) rafId = requestAnimationFrame(tick);
  }
  function onScroll() {
    targetY = window.scrollY || 0;
    if (!rafId) rafId = requestAnimationFrame(tick);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Share / copy link (article pages) ---
  document.querySelectorAll('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function () { b.textContent = '已复制 ✓'; setTimeout(function () { b.textContent = '复制链接'; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(location.href).then(done, done);
      } else { done(); }
    });
  });
  document.querySelectorAll('.share-row a').forEach(function (a) {
    var u = encodeURIComponent(location.href);
    var ti = encodeURIComponent(document.title);
    if (a.href.indexOf('x.com/intent/tweet') !== -1) a.href = 'https://x.com/intent/tweet?text=' + ti + '&url=' + u;
    if (a.href.indexOf('t.me/share/url') !== -1) a.href = 'https://t.me/share/url?url=' + u + '&text=' + ti;
  });

  // --- Page transition: fade out gently, then navigate (internal links only) ---
  document.querySelectorAll('a[href]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || a.target === '_blank') return;
      if (a.hostname && a.hostname !== location.hostname) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      document.body.classList.add('page-leaving');
      setTimeout(function () { location.href = href; }, 450);
    });
  });
})();
