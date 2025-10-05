import React, { useState, useEffect, useRef } from 'react'
import './index.css'

const App = () => {
  const wsRef = useRef(null)
  const chatBoxRef = useRef(null)
  const [username, setUsername] = useState('')
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [onlineCount, setOnlineCount] = useState(0)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const closeMessageBeforeUnload = () => {
      if (
        wsRef.current && 
        wsRef.current.readyState === WebSocket.OPEN
      ) {
        wsRef.current.send(JSON.stringify({
          type: 'system',
          text: username + '离开了聊天室',
          time: new Date().toLocaleTimeString()
        }))
        setIsConnected(false)
        console.log('disconnected from the server')  
      }
    }
    
    window.addEventListener('beforeunload', closeMessageBeforeUnload)

    return () => {
      window.removeEventListener('beforeunload', closeMessageBeforeUnload)
    }
  }, [username])

  const connectToServer = () => {
    const ws = new WebSocket(`ws://localhost:3000`)
    wsRef.current = ws
    ws.onopen = () => {
      setIsConnected(true)
      console.log('connected to the server')
      wsRef.current.send(JSON.stringify({
        type: 'system',
        text: username + '进入了聊天室',
        time: new Date().toLocaleTimeString()
      }))
    }
    ws.onmessage = (e) => {
      const data = JSON.parse(e.data)
      console.log('get---message---', data)
      if (data.type === 'userCount') {
        setOnlineCount(data.userCount)
      } else {
        setMessages(prevMessages => [...prevMessages, data])
      }
    }
  }

  const handleSetUsername = () => {
    if (username.trim()) {
      setUsername(username.trim())
      connectToServer()
    }
  }

  const handleSend = () => {
    if (inputMessage && inputMessage.trim()) {
      wsRef.current.send(JSON.stringify({
        type: 'message',
        username,
        text: inputMessage,
        time: new Date().toLocaleTimeString()
      }))
      setInputMessage('')
    }
  }

  return (
    <div className='app'>
      <h1>WebSocket 聊天室</h1>
      {
        !isConnected ? <div className='username-box'>
          <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <button id="setUsername" onClick={handleSetUsername}>设置用户名并进入聊天室</button>
        </div> : <div className='chat-box' ref={chatBoxRef}>
          {
            messages.map((message, index) => (
              <div 
                key={index} 
                className={message.type === 'system' ? 'system-message' : 'user-message'}
              >
                {
                  message.type === 'system' ? 
                  <i>{`[${message.time}] ${message.text}`}</i> : 
                  <span>{`[${message.time}] ${message.username}: ${message.text}`}</span>
                }
              </div>
            ))
          }
          <input 
            type="text" 
            id="inputMessage" 
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
          />
          <button id="sendBtn" onClick={handleSend}>发送</button>
          <div id="onlineCount">在线人数：{onlineCount}</div>
        </div>
      }
    </div>
  )
}

export default App