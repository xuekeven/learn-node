
const WebSocket = require('ws')
const PORT = 3000
const wss = new WebSocket.Server({ port: PORT })
let userCount = 0;

console.log(`WebSocket服务已启动在 ${PORT} 端口`)

wss.on('connection', ws => {
  console.log('a client was connected')

  broadcast({
    type: 'userCount',
    userCount: ++userCount,
  })

  ws.on('message', message => {
    console.log('ws.on---message', message)
    broadcast(JSON.parse(message))
  })

  ws.on('close', () => {
    broadcast({
      type: 'userCount',
      userCount: --userCount,
    })
  })
})

function broadcast(data) {
  wss.clients.forEach(cli => {
    if (cli.readyState === WebSocket.OPEN) {
      cli.send(JSON.stringify(data))
    }
  })
}