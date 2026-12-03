# PROMPT_V1：首页 v0 任务

> 记录说明（2026-12-03）：本仓库此前停在“正式应用创建之前”的提交，没有首页代码，也没有 1.4 的决定记录。
> 本次按“补齐第 2 章前提”的范围操作：沿用课程参考起点 `ch02-start-v1` 的合成示例内容与决定，
> 没有替换成个人内容（本仓库目前没有个人文案，1.1 的欢迎语改动保持不变）。
> 要改成你自己的姓名、简介、项目或真实链接，改本文件并同步 `src/App.tsx`、`index.html` 的对应文字即可。

## 人工决定（沿用 ch02-start-v1）

| 问题 | 决定 | 来源 |
| --- | --- | --- |
| 姓名与简介 | “示例同学”；“正在学习 AI 协作开发。” | 参考起点 `ch02-start-v1` 的合成示例（PLACEHOLDER_CONTENT.md 的公开练习素材），本次沿用 |
| 项目区展示什么 | 1 张卡：“学习笔记：记录课程练习” | 同上 |
| 首屏按钮去哪 | “查看项目”跳到本页项目区（`href="#projects"`） | 同上 |
| 项目卡是否跳转 | 不跳转，也不编造 URL；项目卡为纯展示卡片 | 同上 |
| 视觉 | 无额外要求；沿用 setup-check 的配色与系统字体 | 同上 |
| 页面标题与项目区标题 | 标签页标题“示例同学 · 个人主页”；项目区标题“项目” | 同上 |
| 可写范围 | 根目录 `index.html`、`package.json`、`vite.config.ts`、`tsconfig*.json`、`src/`；不改 `setup-check/`、`docs/` 与课程材料 | PROJECT_BRIEF.md、docs/setup/TOOLCHAIN.md |

## 实现范围

- React + TypeScript + Vite，入口为根目录 `index.html` → `src/main.tsx` → `src/App.tsx`。
- 依赖版本按 docs/setup/TOOLCHAIN.md 固定（react 19.1.1、vite 7.3.6、typescript 5.9.2、@vitejs/plugin-react 5.0.4），
  `overrides` 固定 rollup 4.63.6。
- `setup-check/` 保持在根目录，不复制进 `public/`，不进入构建入口。

## 验收依据

- 首屏显示姓名与简介，“查看项目”跳到本页项目区；项目卡不跳转。
- `npm run build`（`tsc -b && vite build`）成功，浏览器无明显控制台错误。
- 正式应用与 `dist/` 产物不包含环境检查页、密钥或私人资料。

## 待补做

- `package-lock.json` 由本机 `npm install` 生成，需实际构建验证后与应用一起提交。
- 1.1 / 1.2 的证据文档（`docs/evidence/`）本次未写。
