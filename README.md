# DesignPick — 精选网站灵感 × AI 提示词生成器

> 精选全球优秀网站 → 浏览体验 → 查看设计分析 → AI 生成代码

## 功能

- 🌐 **56 个精选网站** — 来自 Awwwards (SOTD/SOTM/SOTY)、FWA、Dribbble、Mobbin
- 🖥📱 **网页 + 移动端** — 支持按平台筛选
- 🔍 **6 维度设计分析** — 布局、字体、配色、动画、交互、特色
- 🎯 **AI 提示词生成** — 选择技术栈 + 页面类型，一键生成完整 prompt
- 📋 **一键复制** — 直接粘贴到 Cursor / Claude / Copilot

## 本地运行

```bash
python3 -m http.server 8090
# 打开 http://localhost:8090
```

## 数据来源

| 来源 | 说明 |
|------|------|
| Awwwards SOTD/SOTM/SOTY | 每日/每月/年度最佳网站 |
| FWA | 前沿网页设计奖 |
| Dribbble | 设计社区热门 |
| Mobbin | 移动端 UI/UX 参考 |

## 项目结构

```
├── index.html        # 主页面
├── style.css         # 暗色主题样式
├── sites-data.js     # 56 个网站数据 + 设计分析
├── app.js            # 交互逻辑
└── thumbnails/       # 网站截图缓存
```
