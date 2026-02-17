# Wise Portal

极简科技风个人导航门户，基于 Next.js App Router + Tailwind CSS + Framer Motion。

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 查看页面。

## 常用命令

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## GitHub 提交指南

详细提交流程文档见：

- `docs/GITHUB_SUBMIT_GUIDE.md`

## 一键部署到 Vercel

本项目已包含 `vercel.json`，可直接在 Vercel 导入 GitHub 仓库部署。

推荐流程：

1. 代码推送到 GitHub `main` 分支
2. 登录 Vercel，选择 `New Project`
3. 导入仓库 `WiseInvest513/Tblog`
4. 默认配置直接 Deploy

构建命令已配置为：

- Install: `npm ci`
- Build: `npm run build`
- Dev: `npm run dev`

## 技术栈

- Next.js (App Router)
- Tailwind CSS
- Framer Motion
- Lucide React
