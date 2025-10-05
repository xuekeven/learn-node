const http = require('http')

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')

  const response = {
    message: 'Hello World!',
    time: new Date().toLocaleString(),
    status: 'success',
  }

  res.end(JSON.stringify(response, null, 2))
})

server.listen(3000, () => {
  console.log('HTTP 服务器已启动，正在监听端口：3000')
  console.log('访问地址：http://localhost:3000')
})