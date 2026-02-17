# GitHub 提交与推送完整指南

本文档用于指导你把本地项目提交并推送到远端仓库：`https://github.com/WiseInvest513/Tblog.git`。

## 0. 前置准备

- 已安装 Git（`git --version` 可查看）
- 已登录 GitHub 账号（浏览器可正常访问）
- 本地项目已可运行（`npm run dev`）

## 1. 初始化与检查仓库状态

在项目根目录执行：

```bash
git status
git branch
git remote -v
```

说明：

- `git status`：查看改动与暂存状态
- `git branch`：查看当前分支（一般是 `main`）
- `git remote -v`：查看远端地址

## 2. 配置远端仓库（首次）

如果没有远端，添加 `origin`：

```bash
git remote add origin https://github.com/WiseInvest513/Tblog.git
```

如果已有远端但地址不对，更新：

```bash
git remote set-url origin https://github.com/WiseInvest513/Tblog.git
```

再次检查：

```bash
git remote -v
```

## 3. 提交代码（Commit）

### 3.1 查看改动

```bash
git status
git diff
```

### 3.2 暂存改动

```bash
git add .
```

如果你只想提交部分文件，可替换为指定路径：

```bash
git add app components docs README.md vercel.json
```

### 3.3 生成提交

```bash
git commit -m "feat: build futuristic portal and deployment setup"
```

建议提交信息格式：

- `feat:` 新功能
- `fix:` 修复问题
- `refactor:` 重构
- `docs:` 文档更新
- `chore:` 维护性改动

## 4. 首次推送到 GitHub

```bash
git push -u origin main
```

如果默认分支不是 `main`，请替换为你的实际分支名。

后续推送可直接用：

```bash
git push
```

## 5. 常见报错与处理

### 5.1 `remote origin already exists`

说明远端已存在，执行：

```bash
git remote set-url origin https://github.com/WiseInvest513/Tblog.git
```

### 5.2 `rejected`（远端有新提交）

先拉取再推送：

```bash
git pull --rebase origin main
git push
```

### 5.3 `Authentication failed`

HTTPS 推送推荐使用 GitHub PAT（Personal Access Token）作为密码。

- Username：你的 GitHub 用户名
- Password：填写 PAT（不是 GitHub 登录密码）

也可以改为 SSH 推送（需提前配置 SSH Key）。

## 6. 推荐工作流（日常）

```bash
git checkout -b feat/xxx
git add .
git commit -m "feat: xxx"
git push -u origin feat/xxx
```

然后在 GitHub 发起 Pull Request 合并到 `main`。

## 7. 发布前检查清单

- `npm run lint` 通过
- `npm run build` 通过
- `.env` 等敏感文件未提交
- README 与部署文档同步更新

---

如需，我可以继续给你加一份 `GitHub + Vercel` 的图文版 SOP（含每一步截图说明）。
