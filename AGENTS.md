# AGENTS.md - 暑假学习乐园

## 项目概览

面向小学一年级男生的暑假学习复习 Web 应用，Pad 浏览器优先体验。包含语文生字复习、数学练习、阅读打卡、成就系统等模块。

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + 自定义 CSS（globals.css 中纯 CSS 定义组件样式）
- **UI 组件**: shadcn/ui (src/components/ui/)
- **状态管理**: React Context + localStorage
- **数据持久化**: localStorage（纯前端，无后端）

## 目录结构

```
src/
├── app/
│   ├── globals.css         # 全局样式 + 自定义动画 + 自定义组件样式
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 主页面（SPA 入口，Tab 路由）
├── components/
│   ├── ui/                 # shadcn/ui 组件库
│   ├── BottomNav.tsx       # 底部 Tab 导航
│   ├── CelebrationEffect.tsx  # 庆祝动画（星星/彩屑/鼓励提示）
│   ├── home/
│   │   └── HomePage.tsx    # 今日任务首页
│   ├── chinese/
│   │   └── ChinesePage.tsx # 语文复习（单元列表/生字详情/闯关模式）
│   ├── math/
│   │   └── MathPage.tsx    # 数学练习（加减法/人民币/钟表/找规律）
│   └── profile/
│       └── ProfilePage.tsx # 我的成就（阅读打卡/暑假计划/徽章/成长树）
├── context/
│   └── AppContext.tsx       # 全局状态 Context（星星/任务/进度/成就）
├── lib/
│   ├── utils.ts            # 通用工具函数
│   ├── data.ts             # 静态数据（生字/成就/计划）+ 数学出题生成器
│   └── store.ts            # localStorage 持久化 + 状态更新函数
└── hooks/
    └── use-mobile.ts       # 移动端检测 hook
```

## 构建与测试命令

- `pnpm ts-check` — TypeScript 类型检查
- `pnpm lint --quiet` — ESLint 静态检查
- `pnpm build` — 生产构建
- `pnpm dev` — 开发环境（端口 5000）

## 开发规范

### CSS 规范

- 自定义组件样式（card-cute, btn-cute-*, option-btn 等）在 globals.css 中用**纯 CSS** 定义，**不可用 `@apply` 引用这些自定义类名**（Tailwind v4 不支持）
- Tailwind 原子类可直接在 JSX className 中使用
- 动画定义在 globals.css 中的 `@keyframes` 块

### 状态管理规范

- 全局状态通过 `AppContext` 管理，使用 `useApp()` hook 访问
- 所有数据写入 localStorage，通过 `lib/store.ts` 的函数操作
- 不要直接操作 localStorage，使用 store.ts 提供的函数

### 数据模型

- `AppUserState` 是核心数据类型，定义在 `lib/data.ts`
- 生字数据按单元组织，每个单元包含多个 `CharacterData`
- 数学题目通过 `generateMathQuestions()` 函数动态生成
- 成就系统通过 `achievements` 数组定义条件

### 组件规范

- 页面内路由使用 useState 管理 view 状态，不使用 Next.js 路由
- 所有交互组件必须用 `'use client'` 标记
- Pad 适配：最小触控区域 48x48px，大字体（18px+），大圆角
- 禁止在渲染中使用 Math.random()，必须在 useEffect 中调用
