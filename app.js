// ========== DesignPick App v2 ==========
let currentSite = null;
let selectedTech = null;
let selectedPage = 'landing';

// Get thumbnail URL via microlink API (free screenshot service)
// Color presets for each site's card preview
const SITE_COLORS = {
  'stripe': 'linear-gradient(135deg, #635bff 0%, #8b5cf6 50%, #06b6d4 100%)',
  'apple-vision-pro': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
  'notion': 'linear-gradient(135deg, #ffffff 0%, #f7f6f3 50%, #e8e5df 100%)',
  'linear': 'linear-gradient(135deg, #0f0f1a 0%, #1e1b4b 50%, #312e81 100%)',
  'vercel': 'linear-gradient(135deg, #000000 0%, #111111 50%, #1a1a2e 100%)',
  'goDaddy-studio': 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
  'craft': 'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 50%, #c9a87c 100%)',
  'arc-browser': 'linear-gradient(135deg, #ff6b6b 0%, #ffd93d 50%, #6bcb77 100%)',
  'active-theory': 'linear-gradient(135deg, #0c0c1d 0%, #1a0a2e 50%, #2d1b69 100%)',
  'bruno-simon': 'linear-gradient(135deg, #74b9ff 0%, #55efc4 50%, #ffeaa7 100%)',
  'locomotive': 'linear-gradient(135deg, #dfe6e9 0%, #b2bec3 50%, #636e72 100%)',
  'aether': 'linear-gradient(135deg, #d4a574 0%, #8fbc8f 50%, #a0522d 100%)',
  'kettlefire': 'linear-gradient(135deg, #f5f0e8 0%, #c8a96e 50%, #8b7355 100%)',
  'google-arts': 'linear-gradient(135deg, #4285f4 0%, #ea4335 25%, #fbbc05 50%, #34a853 75%)',
  'moma': 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, #d50000 100%)',
  'little-zombies': 'linear-gradient(135deg, #0f0f23 0%, #1a0a2e 50%, #ff00ff 100%)',
  'spotify-wrapped': 'linear-gradient(135deg, #1db954 0%, #191414 50%, #e91e63 100%)',
  'noma': 'linear-gradient(135deg, #f5f0e8 0%, #8b7355 50%, #556b2f 100%)',
  'studio-maarten': 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 50%, #000000 100%)',
  'github-year': 'linear-gradient(135deg, #0d1117 0%, #161b22 50%, #238636 100%)',
  'the-unseen': 'linear-gradient(135deg, #0f0f0f 0%, #1a0a2e 50%, #ff0080 100%)',
  'figma': 'linear-gradient(135deg, #f24e1e 0%, #ff7262 25%, #a259ff 50%, #1abcfe 75%)',
  'rappi': 'linear-gradient(135deg, #fff 0%, #ff6b00 50%, #ff3d00 100%)',
  'obys': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #6366f1 100%)',
  'framer': 'linear-gradient(135deg, #0055ff 0%, #00c2ff 50%, #ff00aa 100%)',
  'raycast': 'linear-gradient(135deg, #1a1a2e 0%, #ff6363 50%, #cd201f 100%)',
  'resend': 'linear-gradient(135deg, #000000 0%, #111111 50%, #ffffff 100%)',
  'cal-com': 'linear-gradient(135deg, #292929 0%, #111827 50%, #2563eb 100%)',
  'supabase': 'linear-gradient(135deg, #1a1a2e 0%, #121212 50%, #3ecf8e 100%)',
  'planetscale': 'linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #7c3aed 100%)',
  'liveblocks': 'linear-gradient(135deg, #ffffff 0%, #f0f0ff 50%, #6366f1 100%)',
  'pitch': 'linear-gradient(135deg, #ffffff 0%, #f5f5ff 50%, #7c3aed 100%)',
  'awwwards': 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, #28cc8c 100%)',
  'stripe-press': 'linear-gradient(135deg, #f5f0e8 0%, #e8e0d0 50%, #0a2540 100%)',
  'nothing': 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #ffffff 100%)',
  'codrops': 'linear-gradient(135deg, #1a1a2e 0%, #2d1b69 50%, #ec4899 100%)',
  'buildspace': 'linear-gradient(135deg, #0f0f0f 0%, #1a0a2e 50%, #f97316 100%)',
  'hashnode': 'linear-gradient(135deg, #ffffff 0%, #f0f8ff 50%, #2962ff 100%)',
  'plausible': 'linear-gradient(135deg, #ffffff 0%, #f0fff0 50%, #5850ec 100%)',
  'doppler': 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3e 50%, #3b82f6 100%)',
  'mintlify': 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 50%, #16a34a 100%)',
  'stagger': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #8b5cf6 100%)',
  'bytedance': 'linear-gradient(135deg, #0a0a0a 0%, #121225 50%, #3b82f6 100%)',
  'polygon': 'linear-gradient(135deg, #0a0a0a 0%, #0d1117 50%, #22c55e 100%)',
  'monday': 'linear-gradient(135deg, #ffffff 0%, #f5f0ff 50%, #7c3aed 100%)',
  'notion-calendar': 'linear-gradient(135deg, #ffffff 0%, #f7f6f3 50%, #e8e5df 100%)',
  'lottiefiles': 'linear-gradient(135deg, #ffffff 0%, #f5f0ff 50%, #8b5cf6 100%)',
  'tailwindcss': 'linear-gradient(135deg, #ffffff 0%, #f0f9ff 50%, #06b6d4 100%)',
  'ui-verse': 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3e 50%, #a855f7 100%)',
  'spotify-ios': 'linear-gradient(135deg, #000000 0%, #121212 50%, #1db954 100%)',
  'instagram': 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%)',
  'uber': 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #276ef1 100%)',
  'doordash': 'linear-gradient(135deg, #ffffff 0%, #fff0f0 50%, #ff3008 100%)',
  'revolut': 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3e 50%, #0075eb 100%)',
  'duolingo': 'linear-gradient(135deg, #ffffff 0%, #f0fff0 50%, #58cc02 100%)',
  'monzo': 'linear-gradient(135deg, #ffffff 0%, #fff0eb 50%, #ff5733 100%)'
};

function getThumbnailUrl(url) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}

// ========== Render Cards ==========
function renderCards(source = 'all', category = 'all', platform = 'all', q = '') {
  const grid = document.getElementById('siteGrid');
  const empty = document.getElementById('emptyState');

  let list = WEBSITES;
  if (source !== 'all') list = list.filter(s => s.source === source);
  if (category !== 'all') list = list.filter(s => s.category.includes(category));
  if (platform !== 'all') list = list.filter(s => (s.platform || 'web') === platform);
  if (q) {
    const ql = q.toLowerCase();
    list = list.filter(s =>
      s.name.toLowerCase().includes(ql) ||
      s.description.includes(ql) ||
      s.tags.some(t => t.includes(ql)) ||
      s.url.includes(ql)
    );
  }

  document.getElementById('siteCount').textContent = list.length;

  if (!list.length) { grid.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';

  grid.innerHTML = list.map(s => {
    const thumb = `thumbnails/${s.id}.png`;
    const bg = SITE_COLORS[s.id] || 'linear-gradient(135deg, #1a1a2e, #16213e)';
    return `
    <div class="site-card" onclick="openSite('${s.id}')">
      <div class="card-img" style="background:${bg}">
        <img src="${thumb}" alt="${s.name}" loading="lazy"
             onload="this.classList.add('loaded')"
             onerror="this.style.display='none'">
        <span class="card-award">${s.award}</span>
        <span class="card-arrow">→</span>
      </div>
      <div class="card-body">
        <div class="card-name">${s.name}</div>
        <div class="card-url">${s.url.replace(/https?:\/\//,'')}</div>
        <div class="card-desc">${s.description}</div>
        <div class="card-tags">${s.tags.slice(0,4).map(t=>`<span class="card-tag">${t}</span>`).join('')}</div>
      </div>
    </div>`;
  }).join('');
}

// ========== Modal ==========
function openSite(id) {
  currentSite = WEBSITES.find(s => s.id === id);
  if (!currentSite) return;
  selectedTech = null;
  selectedPage = 'landing';

  // Reset tabs
  switchTab('visit');

  // Fill visit tab
  document.getElementById('visitFrame').src = currentSite.url;
  document.getElementById('visitName').textContent = currentSite.name;
  document.getElementById('visitBadge').textContent = currentSite.award;
  document.getElementById('visitDesc').textContent = currentSite.description;
  document.getElementById('visitUrl').textContent = currentSite.url;
  document.getElementById('visitUrl').href = currentSite.url;
  document.getElementById('visitTags').innerHTML = currentSite.tags.map(t => `<span class="card-tag">${t}</span>`).join('');
  document.getElementById('openNewTab').href = currentSite.url;

  // Fill analysis tab
  const da = currentSite.designAnalysis;
  document.getElementById('analysisGrid').innerHTML = [
    ['📐 布局', da.layout],
    ['🔤 字体', da.typography],
    ['🎨 配色', da.colorScheme],
    ['✨ 动画', da.animations],
    ['🖱 交互', da.interactions],
    ['💎 特色', da.uniqueFeatures]
  ].map(([title, text]) => `
    <div class="analysis-item">
      <h4>${title}</h4>
      <p>${text}</p>
    </div>
  `).join('');
  document.getElementById('techBadges').innerHTML = currentSite.techHighlights.map(t => `<span class="tech-badge">${t}</span>`).join('');

  // Fill analysis sidebar with basic info
  document.getElementById('analysisName').textContent = currentSite.name;
  document.getElementById('analysisBadge').textContent = currentSite.award;
  document.getElementById('analysisDesc').textContent = currentSite.description;

  // Reset prompt tab
  document.querySelectorAll('.tech-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('btnGen').disabled = true;
  document.getElementById('btnGen').textContent = '选择技术栈后生成提示词 →';
  document.getElementById('promptResult').style.display = 'none';

  document.getElementById('modalBg').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalBg').classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('visitFrame').src = '';
}

// ========== Tabs ==========
function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.getElementById('tabVisit').style.display = name === 'visit' ? 'block' : 'none';
  document.getElementById('tabAnalysis').style.display = name === 'analysis' ? 'block' : 'none';
  document.getElementById('tabPrompt').style.display = name === 'prompt' ? 'block' : 'none';
}

// ========== Prompt Generation ==========
function generatePrompt() {
  if (!currentSite || !selectedTech) return;
  const tech = TECH_STACKS[selectedTech];
  const da = currentSite.designAnalysis;
  const pageName = PAGE_TYPES[selectedPage] || 'Landing Page';

  const prompt = `请帮我创建一个 **${pageName}**，参考 **${currentSite.name}**（${currentSite.url}）的设计风格。

## 参考网站
- 网站：${currentSite.name}
- 地址：${currentSite.url}
- 奖项：${currentSite.award}
- 简介：${currentSite.description}

## 布局特点
${da.layout}

## 字体排版
${da.typography}

## 配色方案
${da.colorScheme}

## 动画效果
${da.animations}

## 交互设计
${da.interactions}

## 独特亮点
${da.uniqueFeatures}

## 技术栈
使用 ${tech.name}：${tech.desc}
${tech.extra}

## 页面模块要求
${getPageModules(selectedPage)}

## 输出要求
1. 代码完整可直接运行（单文件 HTML）
2. 视觉风格要忠实还原参考网站的设计特征
3. 响应式设计，适配桌面端和移动端
4. 动画和交互要精致（hover 效果、过渡动画、滚动效果）
5. 使用中文内容作为占位文本
6. 注意可访问性和语义化 HTML

请直接输出完整代码，不需要额外解释。`;

  document.getElementById('promptText').textContent = prompt;
  document.getElementById('promptResult').style.display = 'block';
  document.getElementById('promptResult').scrollIntoView({ behavior: 'smooth' });
}

function getPageModules(type) {
  const m = {
    landing: '- 导航栏（Logo + 菜单 + CTA 按钮）\n- Hero 区域（主标题 + 副标题 + CTA 按钮 + 背景效果）\n- 客户 Logo 展示条\n- 功能/特性展示区（3-4 个卡片，图标 + 标题 + 描述）\n- 数据/指标展示区\n- 用户评价/社会证明\n- CTA 区域 + 页脚',
    dashboard: '- 侧边栏导航（图标 + 文字）\n- 顶部搜索栏 + 用户信息\n- 数据概览卡片（KPI 指标，带趋势）\n- 图表区域（柱状图/折线图）\n- 数据表格（排序、筛选）\n- 快捷操作按钮组',
    saas: '- 导航栏\n- Hero 区域（产品价值主张 + 产品截图/演示）\n- 信任指标（客户 Logo、数据）\n- 功能展示区（图文交替）\n- 工作流程说明（步骤）\n- 定价方案卡片\n- FAQ 手风琴\n- CTA + 页脚',
    ecommerce: '- 顶部搜索 + 购物车\n- 分类导航\n- 商品筛选侧边栏\n- 商品网格展示（图片 + 价格 + 标签 + 悬浮效果）\n- 排序和视图切换\n- 分页',
    portfolio: '- 个人介绍 Hero（头像 + 名字 + 职位 + 社交链接）\n- 精选作品展示\n- 作品集网格（悬浮显示详情）\n- 技能/能力展示\n- 工作经历时间线\n- 联系方式表单',
    agency: '- 品牌 Hero（大标题 + 强视觉）\n- 服务介绍（3-4 项）\n- 精选案例展示（大图 + 项目信息）\n- 团队介绍\n- 客户评价\n- 联系方式 + CTA',
    restaurant: '- 全屏 Hero（美食大图 + 餐厅名称）\n- 餐厅介绍（理念/故事）\n- 菜单展示（分类 + 图片 + 价格）\n- 厨师介绍\n- 预约区域\n- 地址 + 营业时间 + 联系方式'
  };
  return m[type] || m.landing;
}

// ========== Copy ==========
function copyPrompt() {
  const text = document.getElementById('promptText').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  }).catch(() => {
    // Fallback for non-HTTPS
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  });
}

// ========== Event Bindings ==========
document.getElementById('modalX').addEventListener('click', closeModal);
document.getElementById('modalBg').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Tabs
document.getElementById('modalTabs').addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (tab) switchTab(tab.dataset.tab);
});

// Tech selection
document.querySelectorAll('.tech-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tech-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedTech = btn.dataset.tech;
    document.getElementById('btnGen').disabled = false;
    document.getElementById('btnGen').textContent = `生成 ${TECH_STACKS[selectedTech].name} 提示词 →`;
  });
});

// Page type
document.getElementById('pageTypeChips').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#pageTypeChips .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  selectedPage = chip.dataset.page;
});

// Generate / Copy / Retry
document.getElementById('btnGen').addEventListener('click', generatePrompt);
document.getElementById('btnCopy').addEventListener('click', copyPrompt);
document.getElementById('btnRetry').addEventListener('click', () => {
  document.getElementById('promptResult').style.display = 'none';
  document.querySelectorAll('.tech-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('btnGen').disabled = true;
});

// Source filters
document.getElementById('sourceFilters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#sourceFilters .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  refreshGrid();
});

// Platform filters
document.getElementById('platformFilters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#platformFilters .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  refreshGrid();
});

// Category filters
document.getElementById('categoryFilters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#categoryFilters .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  refreshGrid();
});

// Search
document.getElementById('searchInput').addEventListener('input', () => refreshGrid());

function refreshGrid() {
  const src = document.querySelector('#sourceFilters .chip.active').dataset.source;
  const cat = document.querySelector('#categoryFilters .chip.active').dataset.category;
  const plat = document.querySelector('#platformFilters .chip.active').dataset.platform;
  const q = document.getElementById('searchInput').value;
  renderCards(src, cat, plat, q);
}

// ========== Init ==========
renderCards();
