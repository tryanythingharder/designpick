// 真实精选网站数据集 — 来源 Awwwards / CSS Design Awards / FWA
const WEBSITES = [
  // ============ SITES OF THE DAY ============
  {
    id: 'stripe',
    name: 'Stripe',
    url: 'https://stripe.com',
    source: 'awwwards-sotd',
    category: ['saas', 'fintech'],
    year: 2024,
    thumbnail: 'https://stripe.com/img/v3/newsroom/social.png',
    award: 'Awwwards SOTD',
    description: '全球领先的在线支付平台，以精致的渐变动画和清晰的信息层次著称。',
    designAnalysis: {
      layout: '单栏为主，大量留白，信息层次清晰。Hero 区域使用全屏渐变动画背景。',
      typography: '自研字体 Stripe Sans，标题大号粗体，正文清晰易读。',
      colorScheme: '深蓝/紫色渐变为主，搭配白色文字和青色强调色。',
      animations: '平滑的 CSS 渐变过渡、滚动驱动的视差效果、SVG 路径动画。',
      interactions: '鼠标跟随效果、平滑滚动、卡片悬浮放大。',
      uniqueFeatures: '实时代码演示、交互式产品示意图、复杂的 SVG 动画插画。'
    },
    techHighlights: ['Next.js', 'Three.js', 'GSAP', 'WebGL'],
    tags: ['渐变动画', '支付', 'SaaS', '精致', 'SVG动画']
  },
  {
    id: 'apple-vision-pro',
    name: 'Apple Vision Pro',
    url: 'https://www.apple.com/apple-vision-pro/',
    source: 'awwwards-sotd',
    category: ['product', 'tech'],
    year: 2024,
    thumbnail: 'https://www.apple.com/newsroom/images/media/introducing-apple-vision-pro/Apple-WWDC23-Vision-Pro-glass-702x434.jpg.large_2x.jpg',
    award: 'Awwwards SOTD',
    description: 'Apple 产品页，极致的 3D 产品展示和流畅的滚动叙事体验。',
    designAnalysis: {
      layout: '全屏滚动叙事，每个 section 填满视口。暗色背景让产品成为焦点。',
      typography: 'SF Pro Display，超大标题 + 精细字重变化。',
      colorScheme: '纯黑背景 + 白色文字 + 渐变光效点缀。',
      animations: 'Scroll-triggered 3D 模型旋转、视差滚动、元素渐入动画。',
      interactions: '滚动驱动的 3D 产品交互展示、流畅的 section 过渡。',
      uniqueFeatures: '3D 产品实时渲染、沉浸式全屏视频、精密的滚动时间线。'
    },
    techHighlights: ['React', 'Three.js', 'WebGL', 'Lottie'],
    tags: ['3D展示', '产品页', '滚动叙事', 'Apple风', '沉浸式']
  },
  {
    id: 'notion',
    name: 'Notion',
    url: 'https://www.notion.so',
    source: 'awwwards-sotd',
    category: ['saas', 'productivity'],
    year: 2024,
    thumbnail: 'https://www.notion.so/cdn-cgi/image/format=auto,width=640,quality=100/front-static/shared/notion-icon-200.png',
    award: 'Awwwards SOTD',
    description: 'All-in-one 工作空间，以简洁的 UI 和细腻的交互著称。',
    designAnalysis: {
      layout: '简洁的单栏布局，左侧导航 + 右侧内容。大量留白。',
      typography: '自研 Notion Sans，标题清晰，正文温暖可读。',
      colorScheme: '浅色底为主，温暖米白，黑色文字，少量品牌色点缀。',
      animations: '微妙的 hover 过渡、平滑的页面切换、打字机效果。',
      interactions: '块级编辑交互、拖拽排序、内联数据库。',
      uniqueFeatures: '所见即所得编辑器、块级内容系统、内联数据库视图。'
    },
    techHighlights: ['React', 'TypeScript', 'Prosemirror'],
    tags: ['简洁', '温暖', '生产力', '编辑器', 'SaaS']
  },
  {
    id: 'linear',
    name: 'Linear',
    url: 'https://linear.app',
    source: 'awwwards-sotd',
    category: ['saas', 'productivity'],
    year: 2024,
    thumbnail: 'https://linear.app/linear-social.png',
    award: 'Awwwards SOTD',
    description: '项目管理工具，暗色主题 + 极致的动效设计，被誉为"设计师最爱的 SaaS"。',
    designAnalysis: {
      layout: '暗色 Dashboard 布局，左侧导航 + 主内容区。信息密度高但清晰。',
      typography: 'Inter 字体，多字重层次。代码用等宽字体。',
      colorScheme: '深灰/纯黑底 + 紫色/蓝色强调色。渐变按钮。',
      animations: '丝滑的页面过渡、命令面板弹出、列表项增删动画。',
      interactions: '键盘优先设计、Cmd+K 命令面板、流畅的 Issue 管理。',
      uniqueFeatures: '毫秒级响应速度、极致的微交互、暗色主题的标杆。'
    },
    techHighlights: ['React', 'TypeScript', 'Tailwind CSS'],
    tags: ['暗色', 'Dashboard', '项目管理', '动效', '键盘优先']
  },
  {
    id: 'vercel',
    name: 'Vercel',
    url: 'https://vercel.com',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: 'https://vercel.com/og-image.png',
    award: 'Awwwards SOTD',
    description: '前端部署平台，极简暗色主题 + 精致的渐变网格背景。',
    designAnalysis: {
      layout: '居中单栏，大量留白。Hero 区域使用网格/极坐标图形背景。',
      typography: 'Inter / Geist Sans，轻薄大标题，清晰正文。',
      colorScheme: '纯黑底 + 白色文字 + 渐变色（蓝紫）点缀。',
      animations: '极坐标网格动画、终端命令实时演示、渐变流动。',
      interactions: '代码即时预览、部署状态实时更新、命令面板。',
      uniqueFeatures: '实时终端演示、速度极快（Next.js SSR）、开发者体验标杆。'
    },
    techHighlights: ['Next.js', 'React', 'Turborepo'],
    tags: ['极简', '暗色', '开发者', '网格动画', '部署']
  },
  {
    id: 'godaddy-studio',
    name: 'GoDaddy Studio',
    url: 'https://studio.godaddy.com',
    source: 'awwwards-sotd',
    category: ['design', 'creative'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '在线设计工具，鲜艳大胆的配色和流畅的交互动画。',
    designAnalysis: {
      layout: '创意型布局，不对称网格 + 大色块区分区域。',
      typography: '圆润的无衬线字体，大号标题，活泼有趣。',
      colorScheme: '高饱和度撞色（紫/橙/绿），渐变色块丰富。',
      animations: '弹性动画、颜色渐变过渡、元素入场动画丰富。',
      interactions: '拖拽式设计交互、实时预览、模板切换。',
      uniqueFeatures: '在线设计编辑器、大量模板、品牌设计工具。'
    },
    techHighlights: ['React', 'Canvas API', 'Fabric.js'],
    tags: ['鲜艳', '创意', '设计工具', '撞色', '活泼']
  },
  {
    id: 'craft',
    name: 'Craft',
    url: 'https://www.craft.do',
    source: 'awwwards-sotd',
    category: ['saas', 'productivity'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '文档工具，Apple 设计美学的极致体现，温暖优雅。',
    designAnalysis: {
      layout: '简洁单栏，图片穿插文字，留白充分。',
      typography: 'SF Pro / 温暖的无衬线字体，大号标题。',
      colorScheme: '浅色暖白底 + 柔和渐变色 + 深色文字。',
      animations: '平滑滚动、图片视差、微妙的 hover 效果。',
      interactions: '块级编辑、拖拽排序、丰富的内容嵌入。',
      uniqueFeatures: 'Apple 生态集成、原生性能、文档内嵌丰富内容类型。'
    },
    techHighlights: ['Swift', 'React', 'TypeScript'],
    tags: ['温暖', 'Apple风', '文档', '优雅', '原生']
  },
  {
    id: 'arc-browser',
    name: 'Arc Browser',
    url: 'https://arc.net',
    source: 'awwwards-sotd',
    category: ['product', 'tech'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '创新浏览器产品页，大胆的色彩运用和创意滚动叙事。',
    designAnalysis: {
      layout: '全屏 section 滚动叙事，每个 section 独特配色。',
      typography: '自研字体，超大标题，大胆的字号对比。',
      colorScheme: '每个 section 不同配色方案，从柔和到鲜艳。',
      animations: 'Scroll-triggered 动画、3D 元素、丰富的转场效果。',
      interactions: '滚动驱动叙事、产品演示交互、视频自动播放。',
      uniqueFeatures: '创新的浏览器 UI 展示方式、品牌色彩大胆变化。'
    },
    techHighlights: ['React', 'Three.js', 'GSAP'],
    tags: ['大胆配色', '滚动叙事', '创新', '浏览器', '3D']
  },
  // ============ AGENCY / PORTFOLIO ============
  {
    id: 'awwwards-developer',
    name: 'Active Theory',
    url: 'https://activetheory.net',
    source: 'awwwards-sotd',
    category: ['agency', 'portfolio'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '创意数字工作室，WebGL 3D 体验的天花板，沉浸式交互。',
    designAnalysis: {
      layout: '全屏沉浸式体验，自定义滚动和导航。',
      typography: '简洁的无衬线字体，信息精简。',
      colorScheme: '暗色为主，渐变光效点缀。',
      animations: 'WebGL 3D 场景、粒子效果、复杂的空间变换。',
      interactions: '鼠标驱动的 3D 交互、自定义光标、沉浸式导航。',
      uniqueFeatures: '实时 3D 渲染、创意实验室、极致的性能优化。'
    },
    techHighlights: ['Three.js', 'WebGL', 'GLSL', 'Canvas'],
    tags: ['WebGL', '3D', '沉浸式', '创意工作室', '极致']
  },
  {
    id: 'bruno-simon',
    name: 'Bruno Simon Portfolio',
    url: 'https://bruno-simon.com',
    source: 'awwwards-soty',
    category: ['portfolio', 'creative'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTY 2023',
    description: '用一辆 3D 小车作为导航方式的个人作品集，WebGL 交互创意标杆。',
    designAnalysis: {
      layout: '3D 游戏化场景，用户驾驶小车探索作品集。',
      typography: '简洁的无衬线字体叠加在 3D 场景上。',
      colorScheme: '低多边形风格，柔和的绿色草地 + 蓝天。',
      animations: '实时物理引擎、车辆碰撞、环境动画。',
      interactions: '键盘/鼠标控制车辆、点击物体查看详情。',
      uniqueFeatures: '游戏化作品集、物理引擎、实时 3D 场景。'
    },
    techHighlights: ['Three.js', 'Cannon.js', 'GLSL'],
    tags: ['游戏化', 'WebGL', '3D', '物理引擎', '创意']
  },
  {
    id: 'locomotive',
    name: 'Locomotive',
    url: 'https://locomotive.ca',
    source: 'awwwards-sotd',
    category: ['agency', 'portfolio'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '加拿大创意机构，以极简精致的设计和丝滑的滚动效果著称。',
    designAnalysis: {
      layout: '极简单栏，大量留白，内容按时间线排列。',
      typography: '大号衬线/无衬线混搭标题，精致的排版。',
      colorScheme: '白底 + 黑色文字 + 偶尔的品牌色强调。',
      animations: '平滑的视差滚动（Locomotive Scroll）、文字动画。',
      interactions: '自定义滚动条、平滑滚动、项目卡片 hover 效果。',
      uniqueFeatures: 'Locomotive Scroll 库的完美示范、排版设计标杆。'
    },
    techHighlights: ['Next.js', 'Locomotive Scroll', 'GSAP'],
    tags: ['极简', '滚动效果', '排版', '创意机构', '精致']
  },
  // ============ E-COMMERCE ============
  {
    id: 'aether',
    name: 'Aether',
    url: 'https://aetherhats.com',
    source: 'awwwards-sotd',
    category: ['ecommerce', 'fashion'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '高端户外品牌电商，极致的产品摄影展示和沉浸式购物体验。',
    designAnalysis: {
      layout: '大图产品展示，全屏 Hero + 网格商品列表。',
      typography: '极细字体，大号标题，高端感。',
      colorScheme: '米白/灰褐色底 + 深色文字，自然色调。',
      animations: '图片渐入、平滑滚动、产品 360° 展示。',
      interactions: '沉浸式产品浏览、快速预览、无刷新购物车。',
      uniqueFeatures: '产品 360° 旋转展示、高端摄影风格、品牌故事叙事。'
    },
    techHighlights: ['Shopify', 'React', 'Three.js'],
    tags: ['电商', '高端', '产品展示', '自然色', '户外']
  },
  {
    id: 'kettlefire',
    name: 'Kettle & Fire',
    url: 'https://kettleandfire.com',
    source: 'awwwards-sotd',
    category: ['ecommerce', 'food'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '有机食品电商，温暖的色调和生动的产品展示。',
    designAnalysis: {
      layout: '传统电商布局优化版，清晰的分类和产品卡片。',
      typography: '圆润的手写风标题 + 清晰的正文字体。',
      colorScheme: '暖白/奶油色底 + 绿色/橙色强调色。',
      animations: '产品卡片 hover 效果、滚动触发的渐入动画。',
      interactions: '订阅流程优化、产品比较、营养信息展开。',
      uniqueFeatures: '品牌故事融入购物流程、温暖的视觉风格。'
    },
    techHighlights: ['Shopify Plus', 'React', 'Klaviyo'],
    tags: ['电商', '食品', '温暖', '有机', '品牌故事']
  },
  // ============ CULTURE / ART ============
  {
    id: 'google-arts',
    name: 'Google Arts & Culture',
    url: 'https://artsandculture.google.com',
    source: 'awwwards-sotd',
    category: ['culture', 'education'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: 'Google 艺术与文化平台，丰富的交互式艺术探索体验。',
    designAnalysis: {
      layout: '卡片式网格布局，多列自适应。',
      typography: 'Google Sans，清晰统一的字体系统。',
      colorScheme: '白底 + 多彩卡片，每个主题独立配色。',
      animations: '卡片 hover 动画、3D 艺术品浏览、时间线动画。',
      interactions: 'AI 艺术匹配、街景博物馆漫游、高清艺术品缩放。',
      uniqueFeatures: 'AI 驱动的艺术推荐、博物馆街景、超高分辨率艺术品浏览。'
    },
    techHighlights: ['Angular', 'WebGL', 'TensorFlow.js'],
    tags: ['艺术', '文化', '教育', 'AI', '交互式']
  },
  {
    id: 'moma',
    name: 'MoMA',
    url: 'https://www.moma.org',
    source: 'awwwards-sotd',
    category: ['culture', 'institution'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '纽约现代艺术博物馆官网，极简优雅的排版和艺术品展示。',
    designAnalysis: {
      layout: '极简网格布局，大量留白，艺术品图片为主。',
      typography: 'MoMA 自研字体，优雅的衬线标题 + 无衬线正文。',
      colorScheme: '白底 + 黑色文字 + 红色品牌色点缀。',
      animations: '微妙的 hover 效果、页面过渡动画。',
      interactions: '展览浏览、票务系统、艺术品搜索。',
      uniqueFeatures: '艺术策展式的信息架构、排版设计标杆。'
    },
    techHighlights: ['React', 'Next.js', 'Contentful'],
    tags: ['博物馆', '极简', '排版', '文化', '优雅']
  },
  // ============ GAMING / ENTERTAINMENT ============
  {
    id: 'little-zombies',
    name: 'Little Zombies',
    url: 'https://little-zombies.com',
    source: 'fwa',
    category: ['game', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'FWA SOTD',
    description: '游戏宣传页，像素风 + 复古游戏美学的完美数字演绎。',
    designAnalysis: {
      layout: '全屏沉浸式游戏化体验，自定义导航。',
      typography: '像素字体 + 复古游戏风格文字。',
      colorScheme: '暗色背景 + 高饱和度霓虹色。',
      animations: '像素动画、游戏场景切换、角色动画。',
      interactions: '键盘控制、游戏化交互、隐藏彩蛋。',
      uniqueFeatures: '完整的迷你游戏体验、像素艺术动画、复古美学。'
    },
    techHighlights: ['Phaser.js', 'Canvas', 'Web Audio API'],
    tags: ['游戏', '像素风', '复古', '沉浸式', '创意']
  },
  {
    id: 'spotify-wrapped',
    name: 'Spotify Wrapped',
    url: 'https://spotify.com/wrapped',
    source: 'awwwards-sotd',
    category: ['product', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: 'Spotify 年度回顾，故事化数据呈现和大胆的视觉风格。',
    designAnalysis: {
      layout: '全屏故事卡片式，垂直滚动切换。',
      typography: 'Spotify 字体，超大数字和标题。',
      colorScheme: '大胆渐变色（绿/粉/紫/蓝），每年不同配色。',
      animations: '卡片翻转、数字滚动、渐变过渡、粒子效果。',
      interactions: '社交分享、数据可视化、个性化内容。',
      uniqueFeatures: '数据驱动的个性化故事、社交病毒传播设计。'
    },
    techHighlights: ['React', 'Lottie', 'Canvas API'],
    tags: ['数据可视化', '故事化', '大胆配色', '社交', '年度回顾']
  },
  // ============ FOOD / DRINK ============
  {
    id: 'noma',
    name: 'Noma Restaurant',
    url: 'https://noma.dk',
    source: 'awwwards-sotd',
    category: ['food', 'restaurant'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '全球最佳餐厅之一，极致的美食摄影和优雅的排版设计。',
    designAnalysis: {
      layout: '全屏大图 + 简洁文字，图片驱动的设计。',
      typography: '优雅衬线字体标题，文艺气息。',
      colorScheme: '自然色调（米色/棕色/绿色），温暖舒适。',
      animations: '平滑的图片过渡、微妙的视差效果。',
      interactions: '预约系统、菜单浏览、体验详情。',
      uniqueFeatures: '顶级美食摄影、叙事式品牌故事、餐厅体验的数字化。'
    },
    techHighlights: ['Next.js', 'Sanity CMS', 'Framer Motion'],
    tags: ['餐厅', '美食', '摄影', '优雅', '自然色']
  },
  // ============ ARCHITECTURE ============
  {
    id: 'studio-maarten',
    name: 'Studio Maarten',
    url: 'https://studiomaarten.com',
    source: 'awwwards-sotd',
    category: ['architecture', 'portfolio'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '建筑设计工作室，极简的黑白排版和建筑摄影展示。',
    designAnalysis: {
      layout: '极简网格，大图展示建筑作品，留白极致。',
      typography: '超轻字重的无衬线字体，极简排版。',
      colorScheme: '纯白底 + 黑色文字，偶尔全出血图片。',
      animations: '微妙的 hover 效果、图片缓慢放大。',
      interactions: '项目筛选、全屏图片浏览、联系表单。',
      uniqueFeatures: '建筑摄影的完美展示、极简排版的标杆。'
    },
    techHighlights: ['Next.js', 'GSAP', 'Sanity CMS'],
    tags: ['建筑', '极简', '黑白', '摄影', '排版']
  },
  // ============ EXPERIMENTAL ============
  {
    id: 'year-in-review',
    name: 'GitHub Year in Review',
    url: 'https://github.blog/2024-01-09-github-annual-review/',
    source: 'awwwards-sotd',
    category: ['data', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: 'GitHub 年度回顾，数据驱动的可视化叙事体验。',
    designAnalysis: {
      layout: '垂直滚动叙事，数据图表穿插故事。',
      typography: 'GitHub 自研字体 Monaspace，科技感。',
      colorScheme: '深色背景 + 彩色数据图表 + 渐变强调。',
      animations: '数据图表动态生成、数字滚动、视差效果。',
      interactions: '个人数据查询、社交分享、数据探索。',
      uniqueFeatures: '开发者社区数据的故事化呈现。'
    },
    techHighlights: ['React', 'D3.js', 'Three.js'],
    tags: ['数据可视化', '开发者', '年度回顾', '暗色', '叙事']
  },
  {
    id: 'unseen',
    name: 'The Unseen',
    url: 'https://the-unseen.com',
    source: 'fwa',
    category: ['fashion', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'FWA SOTD',
    description: '时尚品牌网站，实验性的 WebGL 视觉效果和大胆的交互设计。',
    designAnalysis: {
      layout: '全屏沉浸式，自定义导航，打破传统布局。',
      typography: '大胆的超大字体，实验性排版。',
      colorScheme: '暗色底 + 霓虹渐变 + 品牌色。',
      animations: 'WebGL 粒子效果、流体模拟、3D 元素。',
      interactions: '鼠标驱动的视觉效果、自定义光标、空间导航。',
      uniqueFeatures: '实验性 WebGL 效果、流体模拟、时尚与科技融合。'
    },
    techHighlights: ['Three.js', 'WebGL', 'GLSL Shaders'],
    tags: ['实验性', 'WebGL', '时尚', '流体', '暗色']
  },
  // ============ BUSINESS ============
  {
    id: 'figma',
    name: 'Figma',
    url: 'https://figma.com',
    source: 'awwwards-sotd',
    category: ['saas', 'design'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '协作设计工具，明亮活泼的品牌风格和丰富的产品演示。',
    designAnalysis: {
      layout: '居中单栏，产品截图 + 文字交替。清晰的信息层次。',
      typography: 'Whyte 字体，圆润友好。标题大号醒目。',
      colorScheme: '白底 + 多彩品牌色（紫/蓝/绿/橙/红）。',
      animations: '产品界面录制动画、弹性效果、色彩过渡。',
      interactions: '交互式产品演示、实时协作展示。',
      uniqueFeatures: '产品内嵌演示、多色品牌系统、社区展示。'
    },
    techHighlights: ['React', 'TypeScript', 'WebGL'],
    tags: ['设计工具', '协作', '活泼', '多彩', 'SaaS']
  },
  {
    id: 'rappi',
    name: 'Rappi',
    url: 'https://rappi.com',
    source: 'awwwards-sotd',
    category: ['app', 'food'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '拉美超级 App，生动的插画和活泼的 UI 风格。',
    designAnalysis: {
      layout: '活泼的多色块布局，卡片式内容组织。',
      typography: '圆润的无衬线字体，友好亲和。',
      colorScheme: '白色底 + 橙色品牌色 + 多彩插画。',
      animations: '插画动画、卡片滚动动画、颜色过渡。',
      interactions: 'App 下载引导、服务选择、地区切换。',
      uniqueFeatures: '生动的品牌插画、本地化设计、超级 App 展示。'
    },
    techHighlights: ['Next.js', 'Lottie', 'GSAP'],
    tags: ['App', '插画', '活泼', '外卖', '多彩']
  },
  // ============ EXPERIMENTAL / ART ============
  {
    id: 'obys',
    name: 'Obys Agency',
    url: 'https://obys.agency',
    source: 'awwwards-soty',
    category: ['agency', 'creative'],
    year: 2023,
    thumbnail: '',
    award: 'Awwwards SOTY 候选',
    description: '乌克兰创意机构，WebGL 实验和极致的滚动交互设计。',
    designAnalysis: {
      layout: '全屏沉浸式体验，3D 空间导航。',
      typography: '简洁的无衬线字体，精简文字。',
      colorScheme: '暗色底 + 渐变光效。',
      animations: 'WebGL 3D 场景、流体效果、页面变形过渡。',
      interactions: '3D 项目展示、自定义滚动、空间导航。',
      uniqueFeatures: '极致的 WebGL 创意实验、页面过渡动画标杆。'
    },
    techHighlights: ['Three.js', 'GSAP', 'Barba.js', 'GLSL'],
    tags: ['WebGL', '创意机构', '3D', '实验性', '滚动交互']
  },
  // ============ NEW ADDITIONS ============
  {
    id: 'framer',
    name: 'Framer',
    url: 'https://www.framer.com',
    source: 'awwwards-sotd',
    category: ['saas', 'design'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '无代码网站构建工具，精致的产品演示和流畅的交互体验。',
    designAnalysis: {
      layout: '居中单栏，产品演示穿插文字说明。留白充分。',
      typography: 'Inter 字体，清晰的大标题 + 精简正文。',
      colorScheme: '白底 + 多彩渐变强调 + 深色文字。',
      animations: '产品界面实时预览动画、弹性效果、滚动触发。',
      interactions: '交互式产品演示、模板切换、实时预览。',
      uniqueFeatures: '产品内嵌实时编辑演示、模板系统展示。'
    },
    techHighlights: ['React', 'Three.js', 'Framer Motion'],
    tags: ['设计工具', '无代码', '建站', '产品演示', '精致']
  },
  {
    id: 'raycast',
    name: 'Raycast',
    url: 'https://www.raycast.com',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: 'Mac 效率启动器，暗色主题 + 极致的产品展示和开发者体验。',
    designAnalysis: {
      layout: '暗色单栏，产品截图为主，穿插功能介绍。',
      typography: '自研字体，代码等宽字体，清晰的 UI 文字。',
      colorScheme: '深色底 + 渐变强调色（紫/蓝）+ 白色文字。',
      animations: '产品界面动画、键盘快捷键演示、功能对比动画。',
      interactions: '命令面板演示、插件展示、键盘导航。',
      uniqueFeatures: '产品功能的实时演示、开发者友好的展示方式。'
    },
    techHighlights: ['React', 'Next.js', 'MDX'],
    tags: ['开发者', '效率', '暗色', 'Mac', '启动器']
  },
  {
    id: 'resend',
    name: 'Resend',
    url: 'https://resend.com',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '开发者邮件发送 API，极简暗色主题 + 代码优先的产品展示。',
    designAnalysis: {
      layout: '极简单栏，代码示例 + 简洁文字。大量留白。',
      typography: '等宽字体展示代码，Inter 做 UI 文字。',
      colorScheme: '纯黑底 + 白色文字 + 渐变强调。',
      animations: '代码逐字显示、终端效果、微交互动画。',
      interactions: '代码即时复制、API 文档预览、快速注册。',
      uniqueFeatures: '代码优先的展示方式、极简开发者体验。'
    },
    techHighlights: ['Next.js', 'React', 'MDX'],
    tags: ['邮件API', '开发者', '极简', '暗色', 'API']
  },
  {
    id: 'cal-com',
    name: 'Cal.com',
    url: 'https://cal.com',
    source: 'awwwards-sotd',
    category: ['saas', 'productivity'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '开源日程预约工具，清新明亮的设计风格和产品截图展示。',
    designAnalysis: {
      layout: '单栏 + 产品截图穿插。信息层次清晰。',
      typography: '清晰的无衬线字体，标题醒目。',
      colorScheme: '白底 + 蓝色品牌色 + 暗色模式选项。',
      animations: '产品界面动画、功能演示、滚动触发渐入。',
      interactions: '预约流程演示、日历交互、集成展示。',
      uniqueFeatures: '开源品牌特色、预约流程的直观展示。'
    },
    techHighlights: ['Next.js', 'React', 'tRPC'],
    tags: ['日程', '开源', '预约', 'SaaS', '生产力']
  },
  {
    id: 'supabase',
    name: 'Supabase',
    url: 'https://supabase.com',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '开源 Firebase 替代品，暗色主题 + 渐变色 + 代码优先展示。',
    designAnalysis: {
      layout: '单栏，代码示例 + 功能卡片。清晰的分区。',
      typography: '代码等宽字体 + Inter UI 字体。',
      colorScheme: '深色底 + 绿色品牌色 + 渐变强调。',
      animations: '代码演示动画、功能对比、滚动视差。',
      interactions: '代码即时运行、文档预览、快速部署。',
      uniqueFeatures: '开源社区感、代码优先的产品展示。'
    },
    techHighlights: ['Next.js', 'React', 'Tailwind CSS'],
    tags: ['数据库', '开源', 'BaaS', '开发者', '暗色']
  },
  {
    id: 'planetscale',
    name: 'PlanetScale',
    url: 'https://planetscale.com',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '云数据库平台，极简暗色 + 渐变光效 + 优雅的产品展示。',
    designAnalysis: {
      layout: '极简单栏，渐变背景 + 精简文字。',
      typography: 'Inter 字体，大号标题，代码等宽。',
      colorScheme: '深色底 + 紫/蓝渐变 + 白色文字。',
      animations: '渐变流动效果、数据可视化动画。',
      interactions: '数据库操作演示、分支管理展示。',
      uniqueFeatures: '渐变光效的标志性视觉、数据库的优雅展示。'
    },
    techHighlights: ['Next.js', 'React', 'Tailwind CSS'],
    tags: ['数据库', '云服务', '开发者', '暗色', '渐变']
  },
  {
    id: 'liveblocks',
    name: 'Liveblocks',
    url: 'https://liveblocks.io',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '实时协作 API 平台，精致的产品演示和交互式代码示例。',
    designAnalysis: {
      layout: '单栏 + 交互式产品演示。信息丰富但清晰。',
      typography: 'Inter 字体，代码高亮显示。',
      colorScheme: '白底 + 蓝/紫强调色 + 深色代码区。',
      animations: '实时协作演示、多人光标动画、代码高亮。',
      interactions: '协作编辑演示、API 交互预览。',
      uniqueFeatures: '实时多人协作的可视化展示。'
    },
    techHighlights: ['React', 'Next.js', 'WebSocket'],
    tags: ['协作', '实时', 'API', '开发者', 'WebSocket']
  },
  {
    id: 'pitch',
    name: 'Pitch',
    url: 'https://pitch.com',
    source: 'awwwards-sotd',
    category: ['saas', 'design'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '协作演示文稿工具，明亮活泼的品牌风格和流畅的产品演示。',
    designAnalysis: {
      layout: '图文交替单栏，产品截图为主。',
      typography: '自研字体，标题大号醒目，正文温暖。',
      colorScheme: '白底 + 多彩品牌色（紫/绿/橙）。',
      animations: '产品界面动画、模板切换、色彩过渡。',
      interactions: '演示文稿编辑预览、协作展示、模板浏览。',
      uniqueFeatures: '演示文稿的实时编辑展示、多彩品牌系统。'
    },
    techHighlights: ['React', 'TypeScript', 'Canvas API'],
    tags: ['演示文稿', '协作', '设计', 'SaaS', '活泼']
  },
  {
    id: 'awwwards',
    name: 'Awwwards',
    url: 'https://www.awwwards.com',
    source: 'awwwards-sotd',
    category: ['design', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '网页设计评奖平台，设计界的奥斯卡。丰富的内容和社区。',
    designAnalysis: {
      layout: '多列网格，内容密集但组织有序。',
      typography: 'Inter Tight 字体，多字重层次。',
      colorScheme: '白底 + 绿色品牌色 + 黑色文字。',
      animations: '卡片 hover 效果、评分动画、投票交互。',
      interactions: '网站投票、评分系统、证书购买。',
      uniqueFeatures: '设计社区的核心平台、评分系统的视觉化。'
    },
    techHighlights: ['React', 'Next.js', 'GraphQL'],
    tags: ['设计社区', '评奖', '设计', '灵感', 'SaaS']
  },
  {
    id: 'stripe-press',
    name: 'Stripe Press',
    url: 'https://press.stripe.com',
    source: 'awwwards-sotd',
    category: ['ecommerce', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: 'Stripe 出版品牌，极简优雅的书籍展示和精致的排版设计。',
    designAnalysis: {
      layout: '极简单栏，大图书籍封面 + 简洁文字。',
      typography: '优雅衬线字体，大号标题，排版考究。',
      colorScheme: '米白底 + 黑色文字 + 偶尔品牌色点缀。',
      animations: '微妙的 hover 效果、平滑滚动。',
      interactions: '书籍浏览、购买流程、内容预览。',
      uniqueFeatures: '出版物的极致展示、排版设计的标杆。'
    },
    techHighlights: ['Next.js', 'React', 'Stripe Checkout'],
    tags: ['出版', '极简', '排版', '电商', '优雅']
  },
  {
    id: 'nothing',
    name: 'Nothing',
    url: 'https://nothing.tech',
    source: 'awwwards-sotd',
    category: ['product', 'tech'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '科技品牌 Nothing，极简黑白 + 透明设计语言的产品展示。',
    designAnalysis: {
      layout: '全屏产品展示，极简排版，大留白。',
      typography: 'Dot Matrix 风格字体，极简科技感。',
      colorScheme: '纯白/纯黑底 + 透明产品图。',
      animations: '产品 360° 展示、透明效果、微妙动画。',
      interactions: '产品浏览、规格查看、购买流程。',
      uniqueFeatures: '透明设计语言的数字演绎、极简科技美学。'
    },
    techHighlights: ['Next.js', 'Three.js', 'WebGL'],
    tags: ['科技', '极简', '产品', '透明', '黑白']
  },
  {
    id: 'codrops',
    name: 'Codrops',
    url: 'https://tympanus.net/codrops/',
    source: 'awwwards-sotd',
    category: ['creative', 'education'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '前端创意教程网站，WebGL 实验和 CSS 创意效果的宝库。',
    designAnalysis: {
      layout: '文章网格布局，实验展示区。',
      typography: '无衬线字体，代码等宽字体。',
      colorScheme: '深色底 + 彩色实验展示。',
      animations: '各种 CSS/JS 创意实验效果。',
      interactions: '交互式代码演示、实验预览。',
      uniqueFeatures: '前端创意实验的展示平台、代码即设计。'
    },
    techHighlights: ['Three.js', 'GSAP', 'WebGL', 'CSS'],
    tags: ['教程', '创意', '前端', '实验', 'CSS']
  },
  {
    id: 'buildspace',
    name: 'Buildspace',
    url: 'https://buildspace.so',
    source: 'awwwards-sotd',
    category: ['education', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '开发者学习社区，游戏化学习体验和活泼的视觉风格。',
    designAnalysis: {
      layout: '活泼的卡片布局，多彩元素丰富。',
      typography: '圆润无衬线字体，友好亲和。',
      colorScheme: '暗色底 + 霓虹渐变色 + 品牌色。',
      animations: '弹性动画、成就解锁效果、进度动画。',
      interactions: '课程浏览、项目展示、社区互动。',
      uniqueFeatures: '游戏化学习体验、社区驱动的设计。'
    },
    techHighlights: ['Next.js', 'React', 'Tailwind CSS'],
    tags: ['教育', '社区', '游戏化', '开发者', '学习']
  },
  {
    id: 'hashnode',
    name: 'Hashnode',
    url: 'https://hashnode.com',
    source: 'awwwards-sotd',
    category: ['saas', 'blog'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '开发者博客平台，简洁的阅读体验和强大的编辑器。',
    designAnalysis: {
      layout: '经典的博客布局，侧边栏 + 内容区。',
      typography: '清晰的无衬线字体，代码高亮。',
      colorScheme: '白底 + 蓝色品牌色 + 深色文字。',
      animations: '微妙的 hover 效果、阅读进度条。',
      interactions: '文章编辑、评论互动、社区讨论。',
      uniqueFeatures: '开发者博客的标杆、Markdown 编辑器。'
    },
    techHighlights: ['React', 'Next.js', 'GraphQL'],
    tags: ['博客', '开发者', '写作', '社区', 'SaaS']
  },
  {
    id: 'plausible',
    name: 'Plausible Analytics',
    url: 'https://plausible.io',
    source: 'awwwards-sotd',
    category: ['saas', 'analytics'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '隐私友好的网站分析工具，极简清爽的 Dashboard 设计。',
    designAnalysis: {
      layout: '极简单栏 + Dashboard 预览。信息精简。',
      typography: 'Inter 字体，数据清晰易读。',
      colorScheme: '白底 + 绿色品牌色 + 浅色图表。',
      animations: '图表动画、数据增长效果。',
      interactions: '数据筛选、时间范围选择、报告导出。',
      uniqueFeatures: '隐私优先的品牌理念、清爽的 Dashboard。'
    },
    techHighlights: ['Elixir', 'React', 'Tailwind CSS'],
    tags: ['分析', '隐私', '极简', 'Dashboard', 'SaaS']
  },
  {
    id: 'doppler',
    name: 'Doppler',
    url: 'https://www.doppler.com',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '密钥管理平台，暗色主题 + 精致的代码演示和产品展示。',
    designAnalysis: {
      layout: '暗色单栏，代码 + 产品截图穿插。',
      typography: '代码等宽字体 + 清晰 UI 字体。',
      colorScheme: '深色底 + 蓝色强调色 + 白色文字。',
      animations: '代码演示动画、安全效果可视化。',
      interactions: '密钥管理演示、集成展示。',
      uniqueFeatures: '安全产品的优雅展示方式。'
    },
    techHighlights: ['React', 'Next.js', 'TypeScript'],
    tags: ['安全', '密钥', '开发者', '暗色', 'DevOps']
  },
  {
    id: 'mintlify',
    name: 'Mintlify',
    url: 'https://mintlify.com',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '文档平台，精致的排版和优雅的产品展示。',
    designAnalysis: {
      layout: '极简单栏，产品截图 + 精简文字。',
      typography: 'Inter 字体，清晰的标题层次。',
      colorScheme: '白底 + 绿色/蓝色强调色。',
      animations: '微妙的滚动效果、产品预览动画。',
      interactions: '文档编辑预览、搜索演示。',
      uniqueFeatures: '文档工具的精致展示方式。'
    },
    techHighlights: ['React', 'Next.js', 'MDX'],
    tags: ['文档', '开发者', '排版', 'SaaS', '精致']
  },
  {
    id: 'stagger',
    name: 'Stagger',
    url: 'https://www.stagger.dev',
    source: 'awwwards-sotd',
    category: ['saas', 'developer'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTD',
    description: '开发者工具，极简暗色 + 流畅的页面过渡和微交互。',
    designAnalysis: {
      layout: '极简单栏，大量留白，内容精简。',
      typography: 'Inter 字体，轻薄大标题。',
      colorScheme: '深色底 + 白色文字 + 渐变强调。',
      animations: '平滑页面过渡、微交互动画。',
      interactions: '产品演示、功能浏览。',
      uniqueFeatures: '极致的微交互体验。'
    },
    techHighlights: ['React', 'Next.js', 'Framer Motion'],
    tags: ['开发者', '极简', '暗色', '微交互', 'SaaS']
  },
  // ============ AWWWARDS SOTM ============
  {
    id: 'bytedance',
    name: 'ByteDance',
    url: 'https://www.bytedance.com',
    source: 'awwwards-sotm',
    platform: 'web',
    category: ['tech', 'corporate'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTM',
    description: '字节跳动官网，精致的 3D 元素和科技感的视觉设计。',
    designAnalysis: {
      layout: '全屏 Hero + 产品卡片网格。暗色主题。',
      typography: '简洁的无衬线字体，中英文排版。',
      colorScheme: '深色底 + 渐变光效 + 白色文字。',
      animations: '3D 元素、滚动触发动画、平滑过渡。',
      interactions: '产品浏览、品牌故事、全球业务展示。',
      uniqueFeatures: '3D 科技元素、全球化品牌展示。'
    },
    techHighlights: ['Next.js', 'Three.js', 'GSAP'],
    tags: ['科技', '3D', '暗色', '全球化', '字节']
  },
  {
    id: 'polygon',
    name: 'Polygon',
    url: 'https://polygon.io',
    source: 'awwwards-sotm',
    platform: 'web',
    category: ['fintech', 'saas'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTM',
    description: '金融市场数据 API，极简暗色主题和实时数据展示。',
    designAnalysis: {
      layout: '极简单栏，数据可视化图表 + 精简文字。',
      typography: '等宽字体显示数据，Inter 做 UI 文字。',
      colorScheme: '深色底 + 绿色数据色 + 白色文字。',
      animations: '实时数据滚动、图表动画、终端效果。',
      interactions: 'API 文档、数据预览、快速注册。',
      uniqueFeatures: '金融数据的优雅可视化、终端美学。'
    },
    techHighlights: ['React', 'D3.js', 'WebSocket'],
    tags: ['金融', '数据', 'API', '暗色', '实时']
  },
  {
    id: 'monday',
    name: 'Monday.com',
    url: 'https://monday.com',
    source: 'awwwards-sotm',
    platform: 'web',
    category: ['saas', 'productivity'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTM',
    description: '项目管理平台，丰富多彩的品牌风格和直观的产品展示。',
    designAnalysis: {
      layout: '单栏 + 产品截图穿插。色彩丰富。',
      typography: '圆润无衬线字体，友好亲和。',
      colorScheme: '白底 + 多彩品牌色（紫/蓝/绿/粉）。',
      animations: '产品界面动画、功能演示、弹性效果。',
      interactions: '工作流演示、模板浏览、集成展示。',
      uniqueFeatures: '多彩的品牌系统、产品功能的直观展示。'
    },
    techHighlights: ['React', 'Node.js', 'GraphQL'],
    tags: ['项目管理', '多彩', '协作', 'SaaS', '活泼']
  },
  {
    id: 'notion-calendar',
    name: 'Notion Calendar',
    url: 'https://calendar.notion.so',
    source: 'awwwards-sotm',
    platform: 'web',
    category: ['saas', 'productivity'],
    year: 2024,
    thumbnail: '',
    award: 'Awwwards SOTM',
    description: 'Notion 日历产品，极简温暖的设计风格。',
    designAnalysis: {
      layout: '极简单栏，产品截图为主。大量留白。',
      typography: 'Notion Sans，温暖的标题 + 清晰正文。',
      colorScheme: '暖白底 + 深色文字 + 品牌色点缀。',
      animations: '微妙的 hover 效果、页面过渡动画。',
      interactions: '日历交互、Notion 集成展示。',
      uniqueFeatures: 'Notion 生态集成、温暖的设计语言。'
    },
    techHighlights: ['React', 'TypeScript', 'Electron'],
    tags: ['日历', '极简', '温暖', '生产力', 'Notion']
  },
  // ============ DRIBBBLE POPULAR ============
  {
    id: 'lottiefiles',
    name: 'LottieFiles',
    url: 'https://lottiefiles.com',
    source: 'dribbble',
    platform: 'web',
    category: ['design', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'Dribbble Popular',
    description: 'Lottie 动画资源平台，丰富的动画预览和交互式搜索。',
    designAnalysis: {
      layout: '瀑布流动画卡片网格。搜索栏突出。',
      typography: 'Inter 字体，标题醒目。',
      colorScheme: '白底 + 紫色品牌色 + 多彩动画预览。',
      animations: 'Lottie 动画实时预览、卡片 hover 播放。',
      interactions: '动画搜索、下载、编辑器预览。',
      uniqueFeatures: '动画资源的实时预览、社区驱动。'
    },
    techHighlights: ['React', 'Next.js', 'Lottie Web'],
    tags: ['动画', 'Lottie', '设计', '资源', '创意']
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    url: 'https://tailwindcss.com',
    source: 'dribbble',
    platform: 'web',
    category: ['developer', 'saas'],
    year: 2024,
    thumbnail: '',
    award: 'Dribbble Popular',
    description: '实用优先 CSS 框架官网，极简精致的文档和代码展示。',
    designAnalysis: {
      layout: '极简单栏，代码 + 文档交替。留白充分。',
      typography: 'Inter 字体，代码等宽字体高亮。',
      colorScheme: '白底 + 青色品牌色 + 深色代码区。',
      animations: '微妙的滚动效果、代码高亮动画。',
      interactions: '代码复制、文档搜索、Playground。',
      uniqueFeatures: '文档设计的标杆、代码优先的展示。'
    },
    techHighlights: ['Next.js', 'MDX', 'Tailwind CSS'],
    tags: ['CSS', '框架', '文档', '开发者', '极简']
  },
  {
    id: 'ui-verse',
    name: 'UI Verse',
    url: 'https://uiverse.io',
    source: 'dribbble',
    platform: 'web',
    category: ['design', 'creative'],
    year: 2024,
    thumbnail: '',
    award: 'Dribbble Popular',
    description: '开源 UI 元素库，丰富的 CSS 创意组件展示。',
    designAnalysis: {
      layout: '卡片网格，每个卡片是一个 UI 组件预览。',
      typography: '无衬线字体，简洁标签。',
      colorScheme: '暗色底 + 多彩组件预览。',
      animations: '组件 hover 预览、复制动画。',
      interactions: '组件预览、代码复制、分类筛选。',
      uniqueFeatures: '开源 UI 组件的社区展示平台。'
    },
    techHighlights: ['HTML', 'CSS', 'JavaScript'],
    tags: ['UI组件', 'CSS', '开源', '设计', '创意']
  },
  // ============ MOBBIN MOBILE ============
  {
    id: 'spotify-ios',
    name: 'Spotify iOS',
    url: 'https://www.spotify.com',
    source: 'mobbin',
    platform: 'mobile',
    category: ['app', 'music'],
    year: 2024,
    thumbnail: '',
    award: 'Mobbin Featured',
    description: 'Spotify iOS 应用，暗色主题 + 音乐播放器 UI 的标杆。',
    designAnalysis: {
      layout: '底部 Tab 导航 + 列表/网格内容。暗色主题。',
      typography: 'Spotify 字体，紧凑的标题和正文。',
      colorScheme: '纯黑底 + 绿色品牌色 + 白色文字。',
      animations: '播放器滑动、列表滚动、渐变过渡。',
      interactions: '播放控制、播放列表管理、搜索。',
      uniqueFeatures: '音乐 App 的 UI 标杆、暗色模式典范。'
    },
    techHighlights: ['Swift UI', 'UIKit', 'AVFoundation'],
    tags: ['音乐', 'App', '暗色', 'iOS', '播放器']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    source: 'mobbin',
    platform: 'mobile',
    category: ['app', 'social'],
    year: 2024,
    thumbnail: '',
    award: 'Mobbin Featured',
    description: 'Instagram 移动端，社交媒体 UI 的经典设计。',
    designAnalysis: {
      layout: '底部 Tab + 信息流。顶部导航简洁。',
      typography: '系统字体，标题粗体。',
      colorScheme: '白底 + 渐变品牌色（紫/橙/粉）。',
      animations: '双击点赞、Story 滑动、Reel 自动播放。',
      interactions: '滑动浏览、Stories、Reels、DM。',
      uniqueFeatures: '社交媒体 UI 的经典范式、Stories 设计。'
    },
    techHighlights: ['React Native', 'GraphQL'],
    tags: ['社交', 'App', 'Stories', '图片', '经典']
  },
  {
    id: 'uber',
    name: 'Uber',
    url: 'https://www.uber.com',
    source: 'mobbin',
    platform: 'mobile',
    category: ['app', 'transport'],
    year: 2024,
    thumbnail: '',
    award: 'Mobbin Featured',
    description: 'Uber 移动端，地图 + 打车流程的高效 UI 设计。',
    designAnalysis: {
      layout: '全屏地图 + 底部浮层。极简交互。',
      typography: 'Uber Move 字体，清晰醒目。',
      colorScheme: '白底/暗底 + 黑色品牌色。',
      animations: '地图动画、车辆追踪、价格滑入。',
      interactions: '地址选择、车型选择、支付流程。',
      uniqueFeatures: '地图优先的 UI、高效的打车流程。'
    },
    techHighlights: ['Swift', 'Kotlin', 'MapKit'],
    tags: ['打车', 'App', '地图', '高效', '出行']
  },
  {
    id: 'doordash',
    name: 'DoorDash',
    url: 'https://www.doordash.com',
    source: 'mobbin',
    platform: 'mobile',
    category: ['app', 'food'],
    year: 2024,
    thumbnail: '',
    award: 'Mobbin Featured',
    description: 'DoorDash 外卖 App，丰富的商家展示和流畅的下单流程。',
    designAnalysis: {
      layout: '搜索 + 分类 + 商家卡片列表。',
      typography: '圆润无衬线字体，友好亲和。',
      colorScheme: '白底 + 红色品牌色 + 多彩商家图。',
      animations: '卡片滑动、加载骨架屏、订单追踪动画。',
      interactions: '商家浏览、菜单选择、下单支付。',
      uniqueFeatures: '外卖 App 的完整流程设计、实时追踪。'
    },
    techHighlights: ['React Native', 'Node.js'],
    tags: ['外卖', 'App', '食品', '下单', '配送']
  },
  {
    id: 'revolut',
    name: 'Revolut',
    url: 'https://www.revolut.com',
    source: 'mobbin',
    platform: 'mobile',
    category: ['app', 'fintech'],
    year: 2024,
    thumbnail: '',
    award: 'Mobbin Featured',
    description: 'Revolut 金融 App，暗色主题 + 精致的卡片和数据展示。',
    designAnalysis: {
      layout: '卡片式 Dashboard + 底部 Tab。',
      typography: '自研字体，数字清晰醒目。',
      colorScheme: '深色底 + 渐变卡片 + 白色文字。',
      animations: '卡片翻转、数据刷新、交易动画。',
      interactions: '账户管理、转账、加密货币交易。',
      uniqueFeatures: '金融 App 的暗色设计标杆、卡片式 Dashboard。'
    },
    techHighlights: ['React Native', 'TypeScript'],
    tags: ['金融', 'App', '暗色', '卡片', '支付']
  },
  {
    id: 'duolingo',
    name: 'Duolingo',
    url: 'https://www.duolingo.com',
    source: 'mobbin',
    platform: 'mobile',
    category: ['app', 'education'],
    year: 2024,
    thumbnail: '',
    award: 'Mobbin Featured',
    description: 'Duolingo 语言学习 App，游戏化 UI 和吉祥物设计。',
    designAnalysis: {
      layout: '学习路径 + 进度展示。底部 Tab。',
      typography: '圆体字体，友好可爱。',
      colorScheme: '白底 + 绿色品牌色 + 多彩成就。',
      animations: '吉祥物动画、成就解锁、进度条。',
      interactions: '课程选择、练习答题、排行榜。',
      uniqueFeatures: '游戏化学习、吉祥物驱动的 UI。'
    },
    techHighlights: ['React Native', 'Swift', 'Kotlin'],
    tags: ['教育', 'App', '游戏化', '吉祥物', '学习']
  },
  {
    id: 'monzo',
    name: 'Monzo',
    url: 'https://monzo.com',
    source: 'mobbin',
    platform: 'mobile',
    category: ['app', 'fintech'],
    year: 2024,
    thumbnail: '',
    award: 'Mobbin Featured',
    description: 'Monzo 银行 App，温暖的珊瑚色和直观的财务管理界面。',
    designAnalysis: {
      layout: '账户总览 + 交易列表 + 底部 Tab。',
      typography: '自研 Monzo Sans，温暖清晰。',
      colorScheme: '白底 + 珊瑚色品牌色 + 分类色。',
      animations: '交易刷新、预算进度、通知弹出。',
      interactions: '转账、预算管理、通知设置。',
      uniqueFeatures: '温暖的银行 App 设计、直观的财务可视化。'
    },
    techHighlights: ['React Native', 'Swift', 'Kotlin'],
    tags: ['银行', 'App', '温暖', '财务', '英国']
  }
];

// 来源分类
const SOURCES = {
  'awwwards-sotd': { name: 'Awwwards SOTD', desc: '每日最佳网站' },
  'awwwards-sotm': { name: 'Awwwards SOTM', desc: '每月最佳网站' },
  'awwwards-soty': { name: 'Awwwards SOTY', desc: '年度最佳网站' },
  'fwa': { name: 'FWA', desc: '前沿网页设计奖' },
  'dribbble': { name: 'Dribbble', desc: '设计社区热门' },
  'mobbin': { name: 'Mobbin', desc: 'UI/UX 设计参考' },
  'cssda': { name: 'CSS Design Awards', desc: 'CSS 设计大奖' },
  'behance': { name: 'Behance', desc: '创意设计精选' }
};

// 页面类型
const PAGE_TYPES = {
  landing: 'Landing Page（着陆页）',
  dashboard: 'Dashboard（数据仪表盘）',
  saas: 'SaaS 产品页面',
  ecommerce: '电商产品页面',
  blog: '博客/文章列表',
  portfolio: '作品集/个人主页',
  auth: '登录/注册页面',
  settings: '设置/个人中心',
  restaurant: '餐厅/品牌官网',
  agency: '创意机构官网'
};

// 技术栈
const TECH_STACKS = {
  'html-css': { name: 'HTML + CSS', desc: '纯 HTML 和 CSS', extra: '使用语义化 HTML5 和现代 CSS（Flexbox、Grid、CSS Variables、@keyframes 动画）。' },
  'tailwind': { name: 'Tailwind CSS', desc: 'Tailwind CSS 实用优先框架', extra: '使用 Tailwind CSS 类名，通过 CDN 引入。用 Tailwind 实现所有样式和动画。' },
  'react': { name: 'React', desc: 'React 组件化开发', extra: '使用 React 函数组件和 Hooks。样式使用 CSS Modules 或 Tailwind CSS。输出完整可运行的 JSX。' },
  'vue': { name: 'Vue 3', desc: 'Vue 3 组合式 API', extra: '使用 Vue 3 Composition API（<script setup>）。Scoped CSS 做样式。输出完整 .vue SFC。' },
  'nextjs': { name: 'Next.js', desc: 'Next.js 全栈 React', extra: 'Next.js 14+ App Router。Tailwind CSS 做样式。含 "use client" 标记。' },
  'nuxt': { name: 'Nuxt 3', desc: 'Nuxt 3 全栈 Vue', extra: 'Nuxt 3 + Vue 3 Composition API。Tailwind CSS 做样式。' }
};
