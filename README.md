# 邱天天 简单英语

一个面向中文英语学习者的现代静态学习网站。目标是用 2000 个高频英语词，把复杂中文说成简单、自然、可用的英语。

当前 MVP 包含：

- 300 个现代高频词
- 50 条简单表达
- 100 条美国日常高频口语
- 10 篇 Level 1 分级阅读
- 前端本地搜索与分类筛选
- 手机、平板和电脑响应式布局

## 技术结构

项目使用 [Astro](https://astro.build/) 生成纯静态 HTML，不需要数据库、登录、后端或服务器运行时。

```text
.
├── public/                 # favicon 等公开静态文件
├── src/
│   ├── components/         # 可复用页面组件
│   ├── data/               # 所有学习内容 JSON
│   ├── layouts/            # 全站布局、导航和页脚
│   ├── pages/              # 每个网址对应的页面
│   └── styles/             # 全站样式
├── work/
│   └── generate-data.mjs   # 首版示例数据生成脚本
├── astro.config.mjs
└── package.json
```

## 安装与本地运行

需要 Node.js `22.12.0` 或更高版本。

```bash
npm install
npm run dev
```

终端会显示本地网址，通常是 [http://localhost:4321](http://localhost:4321)。

## 构建与预览

```bash
npm run build
npm run preview
```

构建后的网站位于 `dist/`。它只包含静态文件，可以部署到任何静态网站托管平台。

上线前建议完整检查一次：

```bash
npm install
npm run build
npm run preview
```

打开终端显示的预览网址，确认页面无误后再部署。

## 如何维护内容

学习内容都在 `src/data/` 中：

- `words.json`：核心词表
- `expressions.json`：简单表达
- `daily-sentences.json`：高频口语
- `readings.json`：分级阅读

可以直接用文本编辑器修改 JSON。请保持原有字段名、英文双引号和逗号格式。修改后运行 `npm run dev` 即可立即查看效果。

`work/generate-data.mjs` 用于生成首版示例数据。直接手工维护 JSON 后，不要再次运行这个脚本，否则会覆盖当前内容。

## 推荐部署方式：GitHub + Cloudflare Pages

推荐先把项目上传到 GitHub，再让 Cloudflare Pages 自动构建和部署。以后每次向 GitHub 推送修改，Cloudflare Pages 都会自动更新网站。

### 上传到 GitHub

1. 登录 GitHub，点击 **New repository** 创建一个空仓库。
2. 仓库名称可填写 `qiutiantian-easy-english`。
3. 不要在 GitHub 页面中额外创建 README、`.gitignore` 或 License。
4. 在本项目目录运行以下命令，把其中的仓库地址替换成你自己的地址：

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/你的用户名/qiutiantian-easy-english.git
git push -u origin main
```

以后修改网站后，使用以下命令上传：

```bash
git add .
git commit -m "Update website"
git push
```

### 部署到 Cloudflare Pages

1. 把项目上传到 GitHub。
2. 在 Cloudflare Dashboard 中进入 **Workers & Pages → Create → Pages → Connect to Git**。
3. 选择仓库。
4. 使用以下构建配置：

| 配置项 | 填写内容 |
| --- | --- |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 留空 |

5. 如需指定 Node.js 版本，添加环境变量 `NODE_VERSION=22.12.0`。
6. 保存并部署。
7. 部署完成后，Cloudflare Pages 会提供一个可访问的 `pages.dev` 地址。

如需绑定自己的域名，在项目的 **Custom domains** 页面添加域名。

## 部署到 Vercel

1. 把项目上传到 GitHub。
2. 在 Vercel 中选择 **Add New → Project** 并导入仓库。
3. Vercel 会自动识别 Astro。
4. 确认以下配置：

| 配置项 | 填写内容 |
| --- | --- |
| Framework Preset | `Astro` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Root Directory | 留空 |

5. 点击 **Deploy**。

## 部署到 Netlify

1. 把项目上传到 GitHub。
2. 在 Netlify 中选择 **Add new site → Import an existing project**。
3. 选择 GitHub 仓库。
4. 使用以下配置：

| 配置项 | 填写内容 |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Base directory | 留空 |

5. 点击 **Deploy**。

## 不使用 GitHub 手动部署

如果暂时不使用 GitHub，也可以运行 `npm run build`，然后把生成的 `dist/` 文件夹上传到支持静态网站的托管平台。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动本地开发网站 |
| `npm run build` | 构建可上线的静态网站 |
| `npm run preview` | 本地预览构建结果 |

## 页面地址

- `/` 首页
- `/words` 核心词表
- `/simple-expressions` 简单表达
- `/daily-sentences` 高频口语
- `/readings` 分级阅读
- `/search` 站内搜索
- `/about` 关于本站
