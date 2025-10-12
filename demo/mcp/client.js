import WebSocket from "ws";

const wss = new WebSocket('ws://localhost:3010');

wss.on('open', () => {
  console.log('MCP client connected to MCP server');

  // List available tools
  const listRequest = {
    jsonrpc: '2.0',
    id: '1',
    method: 'tools/list',
    params: {}
  };
  wss.send(JSON.stringify(listRequest));
  console.log('Sent tools/list request');

})

wss.on('message', msg => {
  const data = JSON.parse(msg);
  console.log('client Received:', data);

  if (data.id === '1' && data.result.tool) {
    console.log('Available tools:', data.result.tool);
    // After listing tools, call the first tool
    const callRequest = {
      jsonrpc: '2.0',
      id: '2',
      method: 'tools/call',
      params: { name: 'getTime' }
    }
    wss.send(JSON.stringify(callRequest));
    console.log('Sent tools/call request for getTime');
  }

  if (data.id === '2' && data.result.output) {
    console.log('Tool output:', data.result.output);

    const helloRequest = {
      jsonrpc: '2.0',
      id: '3',
      method: 'tools/call',
      params: { name: 'sayHello', user: 'Keven' }
    }
    wss.send(JSON.stringify(helloRequest));
  }

  if (data.id === '3' && data.result.output) {
    console.log('Tool output:', data.result.output);
    const longTaskRequest = {
      jsonrpc: '2.0',
      id: '4',
      method: 'tools/call',
      params: { name: 'longTask' }
    }
    wss.send(JSON.stringify(longTaskRequest));
  }

  if (data.id === '4' && data.result.output) {
    console.log('Tool output:', data.result.output);
    console.log('All tasks completed.');

    const resourceListRequest = {
      jsonrpc: '2.0',
      id: '5',
      method: 'resources/list',
      params: {}
    }
    wss.send(JSON.stringify(resourceListRequest));
  }

  if (data.id === '5' && data.result.resource) {
    console.log('Available resource:', data.result.resource);

    const resourceReadRequest = {
      jsonrpc: '2.0',
      id: '6',
      method: 'resources/read',
      params: { id: data.result.resource[0].id }
    }
    wss.send(JSON.stringify(resourceReadRequest));
  }

  if (data.id === '6' && data.result.resource) {
    console.log('Resource content:', data.result.resource);
    console.log('All operations completed. Closing connection.');
    wss.close();
  }

})

wss.on('close', () => {
  console.log('MCP client disconnected from MCP server');
})