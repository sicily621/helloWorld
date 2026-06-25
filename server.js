const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hello Sicily</title>
</head>
<body>
  <h1>Hello Sicily</h1>
</body>
</html>
  `);
});

server.listen(PORT, () => {
  console.log(`服务器已启动：http://localhost:${PORT}`);
});
