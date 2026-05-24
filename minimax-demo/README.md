# MiniMax API Demo — 代码生成 + 多模态理解

基于 [MiniMax API](https://platform.minimax.chat) 的 Next.js 演示项目，展示 **代码生成** 和 **多模态图片理解** 两大核心能力。

## 功能

- **代码生成** — 支持 10+ 种编程语言，输入需求描述即可生成代码
- **多模态理解** — 上传图片 + 提问，模型分析图片内容并返回结果
- **Token 统计** — 每次调用实时展示 Token 消耗量

## 技术栈

- **前端**: Next.js 14 (App Router) + React 18 + TypeScript
- **AI 模型**: MiniMax `abab6.5s-chat`（代码生成）/ `abab6.5-chat`（多模态）
- **样式**: 纯 CSS，暗色主题

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 配置 API Key
cp .env.local.example .env.local
# 编辑 .env.local，填入你的 MINIMAX_API_KEY

# 3. 启动开发服务器
npm run dev

# 4. 浏览器打开 http://localhost:3000
```

## 获取 MiniMax API Key

1. 访问 [MiniMax 开放平台](https://platform.minimax.chat)
2. 注册/登录账号
3. 在「账户管理 → API Keys」中创建 Key
4. 复制 Key 到 `.env.local` 中

## 近 30 天 Token 用量

> 60 亿+ token（代码生成 + 多模态场景）

## License

MIT
