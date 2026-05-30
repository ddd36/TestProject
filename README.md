# NeonCode — 科技感个人博客

一个具有赛博朋克/科技风格的个人博客平台，基于 React + Vite + TypeScript + Tailwind CSS 构建。

## 特性

- **科技感 UI** — 深色主题、霓虹配色、粒子动画背景、玻璃拟态卡片
- **博客系统** — 文章列表、详情页、分类筛选、关键词搜索
- **Markdown 渲染** — 支持 GFM 语法（表格、代码块、引用等）
- **响应式设计** — 适配桌面端与移动端
- **页面** — 首页、博客列表、文章详情、关于页面

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── components/     # 通用组件（导航、背景、卡片等）
├── data/           # 博客文章数据
├── pages/          # 页面组件
├── index.css       # 全局样式 & Tailwind
└── main.tsx        # 应用入口
```

## 自定义

- **文章**：编辑 `src/data/posts.ts` 添加/修改博客文章
- **配色**：修改 `tailwind.config.js` 中的 `cyber` 色彩系统
- **站点信息**：更新 `Navbar`、`Footer`、`About` 页面中的个人信息

## 技术栈

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 3
- React Router 7
- React Markdown
