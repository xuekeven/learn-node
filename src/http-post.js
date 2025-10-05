const http = require('http')

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')

  if (req.method === 'POST' && req.url === '/api/user') {
    let body = ''

    req.on('data', chunk => {
      body += chunk.toString()
    })

    req.on('end', () => {
      try {
        const userData = JSON.parse(body)

        console.log('accept user data: ', userData)
        console.log('userId: ', userData.userId)
        console.log('name: ', userData.name)
        console.log('email: ', userData.email)

        const response = {
          status: 'success'
        }

        res.statusCode = 200
        res.end(JSON.stringify(response))

      } catch (e) {

        const response = {
          status: 'error',
          message: '无效的 JSON 数据'
        }

        res.statusCode = 400
        res.end(JSON.stringify(response))

      }
    })
  } else {
    const response = {
      message: 'please send POST request to /api/user'
    }

    res.end(JSON.stringify(response))
  }

})

server.listen(3000, () => {
  console.log('HTTP server is starting, listening port: 3000')
  console.log('POST request address: http://localhost:3000/api/user')
})