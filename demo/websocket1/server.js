
const express = require('express');
const http = require('http');
const WebSocket = require('ws')
const path = require('path');
let userCount = 0;

const app = express();

app.use(express.static(path.join(__dirname, 'public')))

const server = http.createServer(app)
const wss = new WebSocket.Server({ server })

wss.on('connection', ws => {
  console.log('connect a cliect', new Date())
  ws.id = Date.now();

  broadcast({
    username: '系统',
    text: '一位新用户加入了聊天室',
    time: new Date().toLocaleTimeString(),
    type: 'system'
  })
  userCount++;
  broadcast({
    userCount,
    type: 'userCount'
  })

  ws.on('message', message => {
    // console.log(
    //   typeof 'accept message: ', 
    //   typeof message, 
    //   typeof JSON.parse(message), 
    //   typeof JSON.stringify(JSON.parse(message)), 
    //   typeof JSON.stringify(message)
    // )
    broadcast(JSON.parse(message))
  })

  ws.on('close', () => {
    console.log('close client')
    broadcast({
      username: '系统',
      text: '一位用户离开了聊天室',
      time: new Date().toLocaleTimeString(),
      type: 'system'
    })
    userCount--;
    broadcast({
      userCount,
      type: 'userCount'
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

const PORT = 3003
server.listen(PORT, () => {
  console.log(`server is working, please visit http://localhost:${PORT}`)
})