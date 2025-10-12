import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 3010 });

console.log('✅ MCP server started on ws://localhost:3010');

// 一：定义工具仓库
const tools = new Map();

function registerTool(name, description, run) {
  tools.set(name, { name, description, run });
}

// 注册基础工具
registerTool('getTime', 'Get the current server time', () => {
  const now = new Date();
  return `Current server time is: ${now.toLocaleString()}`;
})

registerTool('sayHello', 'Return a greeting message', (params) => {
  return `Hello! ${params.user || "Guest"}`;
})

registerTool('longTask', 'Simulate a long-running task', async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('Long task completed after 3 seconds');
    }, 3000);
  });
})

// 二：定义资源仓库

const resources = [
  { id: 'file_1', name: 'User Handle Book', content: 'This is a simple MCP example.' },
  { id: 'file_2', name: 'System Output', content: '2025-10-05: All is right.' }
]

// 三：处理客户端连接和请求

wss.on('connection', ws => {
  console.log('Client connected');

  ws.on('message', async msg => {
    const data = JSON.parse(msg);
    console.log('📩 server Received:', data);

    const { id, method, params } = data;
    if (method === 'tools/list') {
      const tool = Array.from(tools.values()).map(({ name, description }) => ({
        name,
        description,
      }))
      ws.send(JSON.stringify({ jsonrpc: '2.0', id, result: { tool } }))
    } else if (method === 'tools/call') {
      const tool = tools.get(params.name);
      if (!tool) {
        ws.send(JSON.stringify({ jsonrpc: '2.0', id, error: `Tool ${params.name} not found` }));
        return;
      }
      try {
        const output = await tool.run(params);
        ws.send(JSON.stringify({ jsonrpc: '2.0', id, result: { output } }))
      } catch (err) {
        ws.send(JSON.stringify({ jsonrpc: '2.0', id, error: err.message }))
      }
    } else if (method === 'resources/list') {
      const resource = resources.map(({ id, name }) => ({ id, name }));
      ws.send(JSON.stringify({ jsonrpc: '2.0', id, result: { resource } }))
    } else if (method === 'resources/read') {
      const resource = resources.find(r => r.id === params.id);
      if (!resource) {
        ws.send(JSON.stringify({ jsonrpc: '2.0', id, error: `Resource ${params.id} not found` }));
        return;
      }
      ws.send(JSON.stringify({ jsonrpc: '2.0', id, result: { resource } }))
    } else {
      ws.send(JSON.stringify({ jsonrpc: '2.0', id, error: `Unknown method ${method}` }))
    }

  })

  ws.on('close', () => {
    console.log('❌ Client disconnected');
  })
})
