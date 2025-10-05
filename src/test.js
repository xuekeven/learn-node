function add(a, b) {
  return a + b;
}

console.log(add(1, 2));

const os = require('os');

function getSystemInfo() {
  return {
    platform: os.platform(),
    release: os.release(),
    arch: os.arch(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
    cpus: os.cpus(),
    networkInterfaces: os.networkInterfaces(),
    hostname: os.hostname(),
    type: os.type(),
    uptime: os.uptime(),
    loadavg: os.loadavg(),
    totalmem: os.totalmem(),
    freemem: os.freemem(),
    cpus: os.cpus(),
    networkInterfaces: os.networkInterfaces(),
    hostname: os.hostname(),
    type: os.type(),
    uptime: os.uptime(),
    loadavg: os.loadavg(),
  }
}

console.log(getSystemInfo());