# 🚀 火箭发射台（rocket-launch-demo）

创客营 **Day 5《部署与上线》** 配套演示项目：一个零依赖的 Node.js 小网站。

## 本地启动

```bash
node server.js
# 或
npm start
```

浏览器打开 <http://localhost:3000>

## 项目结构

```
demo-rocket/
├── server.js          # 入口：极简服务器 + 迷你 .env 加载器
├── public/
│   └── index.html     # 前端页面（倒计时 + 点火发射动画）
├── package.json       # 项目信息与启动脚本
├── .gitignore         # Git 黑名单：忽略 .env / node_modules 等
├── .env               # 本地配置（不进 Git，只在你的电脑和服务器上各存一份）
├── .env.example       # 配置模板（进 Git，告诉别人需要哪些变量）
└── README.md          # 本文档
```

## 🚀 上线前检查清单（每次部署前过一遍）

- [ ] API Key 全部移入 `.env`，代码里零硬编码
- [ ] `.gitignore` 已忽略 .env / node_modules / dist
- [ ] 生产数据库与开发数据库分离，连接串走 .env
- [ ] 生产构建通过
- [ ] README 写清了安装与启动方式

> 换 key 只改 `.env` 一处，代码一行不动 —— 这就是环境变量分离的意义。
