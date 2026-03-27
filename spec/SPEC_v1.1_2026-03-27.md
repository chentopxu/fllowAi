# FllowAi 产品需求规格说明书 (Spec)

**版本**：1.1  
**日期**：2026-03-27  
**状态**：正式发布

---

## 1. 产品概述

### 1.1 产品背景

FllowAi 是一款聚焦于 AI 开源生态的热点追踪与分析平台。通过每日抓取 GitHub Trending 数据，帮助开发者快速了解 AI 领域的最新热门项目和技术趋势。

### 1.2 产品定位

- **核心用户**：AI/ML 开发者、技术爱好者、创业者、投资人
- **核心价值**：节省信息筛选时间，洞察行业趋势
- **差异化**：不仅展示数据，还提供深度趋势分析和历史对照

---

## 2. 功能规格

### 2.1 核心功能

| 功能 | 描述 | 优先级 | 代码关联 |
|------|------|--------|----------|
| 今日热门 | 展示 GitHub 今日 Trending 项目 | P0 | `src/data/trending.js` (dailyData), `src/App.jsx` (TabPanel) |
| 本周热门 | 展示 GitHub 本周 Trending 项目 | P0 | `src/data/trending.js` (weeklyData), `src/App.jsx` (TabPanel) |
| 本月热门 | 展示 GitHub 本月 Trending 项目 | P0 | `src/data/trending.js` (monthlyData), `src/App.jsx` (TabPanel) |
| 趋势分析 | AI 开源生态深度分析报告 | P1 | `src/data/analysis.js` (trendAnalysis), `src/App.jsx` (AnalysisPanel) |
| 数据自动更新 | 每日 7:00 自动抓取最新数据 | P0 | `scripts/fetch_trending.py`, crontab 配置 |
| 本地数据存储 | 按日期保存数据文件(.md) | P0 | `/opt/fllowAi/data/YYYY-MM-DD.md` |
| Tab 切换显示 | 点击 Tab 切换不同维度内容 | P0 | `src/App.jsx` (activeTab state, TabPanel/AnalysisPanel) |

### 2.2 用户交互

| 交互 | 描述 | 代码关联 |
|------|------|----------|
| Tab 切换 | 点击顶部 Tab 切换不同时间维度的热门项目 | `src/App.jsx` (setActiveTab) |
| 卡片点击 | 点击项目卡片跳转 GitHub 详情页 | `src/App.jsx` (ProjectCard.openLink) |
| 分析查看 | 查看趋势分析报告 | `src/App.jsx` (AnalysisPanel) |
| 响应式布局 | 支持 PC 和移动端访问 | `src/App.css` (@media queries) |

### 2.3 数据源

| 数据源 | 用途 | 代码关联 |
|--------|------|----------|
| GitHub Trending (daily) | 今日热门 | `src/data/trending.js` (dailyData) |
| GitHub Trending (weekly) | 本周热门 | `src/data/trending.js` (weeklyData) |
| GitHub Trending (monthly) | 本月热门 | `src/data/trending.js` (monthlyData) |

### 2.4 数据存储

- **路径**：`/opt/fllowAi/data/YYYY-MM-DD.md`
- **格式**：Markdown
- **保留**：长期保留，按日期命名
- **脚本**：`/opt/fllowAi/scripts/fetch_trending.py`

---

## 3. 技术规格

### 3.1 技术栈

| 层级 | 技术选型 | 代码文件 |
|------|----------|----------|
| 前端框架 | React 19 | `src/main.jsx`, `src/App.jsx` |
| 构建工具 | Vite 8 | `package.json`, `vite.config.js` |
| 包管理器 | pnpm | `package.json` |
| 样式 | CSS | `src/App.css`, `src/index.css` |
| 数据文件 | JavaScript | `src/data/trending.js`, `src/data/analysis.js` |

### 3.2 项目结构

```
/opt/fllowAi/
├── src/
│   ├── App.jsx          # 主应用组件 ← 核心 UI 逻辑
│   ├── App.css          # 样式文件 ← 所有样式
│   ├── main.jsx         # 入口文件
│   ├── index.css        # 全局样式
│   └── data/
│       ├── trending.js  # 热门项目数据
│       └── analysis.js  # 趋势分析数据
├── data/                # 每日数据文件
│   └── 2026-03-27.md
├── scripts/             # 脚本目录
│   └── fetch_trending.py
├── spec/                # 需求文档
│   └── SPEC.md
├── package.json
└── vite.config.js
```

### 3.3 运维配置

| 配置项 | 值 | 说明 |
|--------|-----|------|
| 端口 | 5173 | Vite Dev Server |
| Cron | 0 7 * * * | 每日 7:00 执行 |
| 日志 | /tmp/trending.log | 脚本执行日志 |

---

## 4. 非功能规格

### 4.1 性能要求

- 首屏加载时间 < 2s
- Tab 切换响应 < 100ms

### 4.2 兼容性

- Chrome 90+
- Safari 14+
- 移动端浏览器 (iOS/Android)

### 4.3 可用性

- 页面需在阿里云安全组开放 5173 端口
- 移动端自适应布局（@media max-width: 480px）

---

## 5. 代码修改规范

### 5.1 需求与代码映射

| 需求类型 | 修改范围 | 避免修改 |
|----------|----------|----------|
| Tab 切换功能 | `src/App.jsx` (TabPanel, activeTab) | 其他组件 |
| 样式调整 | `src/App.css` | 除非明确需要 |
| 数据更新 | `src/data/trending.js` 或 `src/data/analysis.js` | 业务逻辑 |
| 新增功能 | 新增组件 + 对应数据文件 | 现有功能代码 |
| Bug 修复 | 仅修改问题相关代码 | 功能代码 |

### 5.2 修改前检查

每次修改前确认：
- [ ] 明确需求对应的代码文件
- [ ] 仅修改必要的代码行
- [ ] 改动后测试相关功能正常
- [ ] 不影响其他功能

---

## 6. 验收标准

### 6.1 功能验收

- [x] 今日/本周/本月 Tab 可正常切换
- [x] 项目卡片显示正确信息（名称、描述、技术栈、Stars）
- [x] 点击卡片可跳转 GitHub
- [x] 趋势分析页面正常展示
- [x] 移动端页面正常显示

### 6.2 运维验收

- [x] 服务可通过 http://120.26.255.164:5173 访问
- [x] Cron 任务已配置（每日 7:00）
- [x] 数据文件已按日期保存

---

## 7. 版本历史

| 版本 | 日期 | 变更 |
|------|------|------|
| v1.0 | 2026-03-27 | 初始版本 |
| v1.1 | 2026-03-27 | 增加代码关联映射 |

---

## 8. 后续迭代

| 优先级 | 功能 | 状态 | 代码关联 |
|--------|------|------|----------|
| P1 | 自动抓取 GitHub 数据并更新前端 | 待开发 | 需修改 `scripts/fetch_trending.py` |
| P1 | 首页展示数据文件列表 | 待开发 | 需新增组件 + 数据 |
| P2 | 项目详情页 | 待规划 | - |
| P2 | 搜索/筛选功能 | 待规划 | - |
| P3 | 订阅功能 | 待规划 | - |

---

**文档维护**：每次产品迭代需更新本文档
**代码原则**：需求与代码一一映射，非必要不修改
