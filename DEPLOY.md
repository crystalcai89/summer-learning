# 暑假学习乐园 - Zeabur 部署指南

## 项目简介

面向小学一年级男生的暑假学习复习 Web 应用，包含语文生字复习、数学练习、古诗乐园、阅读打卡、成就系统等模块。

## 部署前准备

### 1. 注册 Zeabur 账号
- 访问 https://zeabur.com
- 使用 GitHub 账号登录（推荐）或邮箱注册

### 2. 准备代码仓库
将项目代码上传到 GitHub：
```bash
# 初始化 git（如果还没有）
git init
git add .
git commit -m "Initial commit"

# 添加远程仓库（替换为你的 GitHub 仓库地址）
git remote add origin https://github.com/你的用户名/暑假学习乐园.git
git push -u origin main
```

## 部署步骤

### 方式一：GitHub 部署（推荐）

1. **登录 Zeabur**
   - 访问 https://dash.zeabur.com

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Import from GitHub"
   - 选择你的代码仓库

3. **配置部署**
   - Zeabur 会自动识别为 Next.js 项目
   - 确认以下设置：
     - **Build Command**: `pnpm install && pnpm next build`
     - **Start Command**: `pnpm next start`
     - **Node Version**: 18 或更高

4. **环境变量**（本项目无需额外环境变量）
   - 项目使用 localStorage 存储数据，纯前端实现
   - 无需配置数据库或 API 密钥

5. **开始部署**
   - 点击 "Deploy"
   - 等待 2-3 分钟完成构建

6. **获取访问地址**
   - 部署完成后，点击 "Networking" 查看域名
   - 默认地址格式：`https://你的项目名.zeabur.app`

### 方式二：本地 CLI 部署

```bash
# 安装 Zeabur CLI
npm install -g zeabur

# 登录
zeabur login

# 进入项目目录
cd /workspace/projects

# 部署
zeabur deploy
```

## 自定义域名（可选）

1. 在 Zeabur 控制台点击 "Networking"
2. 点击 "Generate Domain" 获取免费域名
3. 或点击 "Custom Domain" 绑定自己的域名

## 常见问题

### Q: 部署后页面空白？
A: 检查浏览器控制台是否有错误，可能是构建问题。重新部署即可。

### Q: 如何更新代码？
A: 推送到 GitHub 后，Zeabur 会自动重新部署。

### Q: 免费额度够用吗？
A: Zeabur 免费额度每月 $5，对于这种纯前端应用完全够用。

### Q: 国内访问速度如何？
A: Zeabur 有亚太节点，国内访问速度较好。

## 项目功能

- 📖 **今日任务** — 每日学习任务卡片，自动识别完成状态
- 🀄 **语文复习** — 6个单元生字复习 + 生字闯关模式
- 📜 **古诗乐园** — 8首必背古诗 + 填空/理解题
- 🧮 **数学练习** — 100以内加减法 + 连加连减口算
- 💰 **认识人民币** — 元角分换算
- 🕐 **认识钟表** — 学会看时间
- 🔍 **找规律** — 数字和图形规律
- 📚 **阅读打卡** — 30天阅读日历 + 阅读记录
- 🏆 **我的成就** — 星星统计 + 15个成就徽章 + 成长树
- 📅 **暑假计划** — 每周学习安排表

## 技术栈

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui 组件库
- localStorage 本地存储

## 联系支持

如有部署问题，可联系 Zeabur 支持或查看文档：https://zeabur.com/docs
