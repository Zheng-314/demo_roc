// server.js —— 零依赖的极简 Node.js 服务器
// 创客营 Day 5《部署与上线》演示项目入口
const http = require('http');
const fs = require('fs');
const path = require('path');

// ---- 迷你 .env 加载器：把 .env 里的 KEY=VALUE 读进 process.env ----
// 生产环境可换成 dotenv 包；这里手写 10 行，零依赖 + 讲清楚原理
function loadEnv(file) {
  try {
    fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach(line => {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m) process.env[m[1]] = m[2];
    });
  } catch (e) {
    // .env 不存在也没关系：全部走默认值
  }
}
loadEnv(path.join(__dirname, '.env'));

// ---- 配置全部来自环境变量（绝不硬编码在代码里） ----
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // 首页
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(path.join(__dirname, 'public', 'index.html')).pipe(res);
    return;
  }
  // 接口：把环境变量读到的信息返回给页面（演示 .env 的威力）
  if (req.url === '/api/info') {
    const key = process.env.OPENAI_API_KEY || '';
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      app: process.env.APP_NAME || 'rocket-demo',
      port: PORT,
      apiKeyMasked: key ? key.slice(0, 7) + '****' : '(未配置)',
      message: '服务器在线，接口正常',
    }));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`🚀 火箭已点火，访问 http://localhost:${PORT}`);
});
