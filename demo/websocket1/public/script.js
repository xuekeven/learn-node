
let username = '匿名用户';
let setedName = false;

const ws = new WebSocket(`ws://${window.location.host}`)

const chat = document.getElementById('chat')
const messaggeInput = document.getElementById('messageInput')
const sendBtn = document.getElementById('sendBtn')
const usernameInput = document.getElementById('usernameInput')
const setUsernameInput = document.getElementById('setUsernameBtn')
const onlineCountEl = document.getElementById('onlineCount')

setUsernameInput.addEventListener('click', () => {
  if (setedName) {
    return
  }
  const name = usernameInput.value.trim()
  if (name) {
    username = name
    setedName = true
    alert(`用户名为：${name}`)
  }
})

ws.onopen = () => {
  console.log('have connected to the server')
}

ws.onmessage = (event) => {
  const data = JSON.parse(event.data)
  const msg = document.createElement('div')
  console.log('onmessage', data)
  if (data.type === 'system') {
    msg.style.color = "gray";
    msg.style.fontStyle = "italic";
    msg.textContent = `[${data.time}] ${data.text}`
  } else if (data.type === 'userCount') {
    onlineCountEl.textContent = data.userCount;
  } else {
    msg.textContent = `[${data.time}] ${data.username}: ${data.text}`
  }
  chat.append(msg)
  chat.scrollTop = chat.scrollHeight
}

sendBtn.addEventListener('click', () => {
  const text = messaggeInput.value.trim();
  if (text) {
    const obj = { 
      username,
      text,
      time: new Date().toLocaleTimeString()
    }
    ws.send(JSON.stringify(obj))
    messaggeInput.value = ''
  }
})
