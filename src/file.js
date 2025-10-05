
const fs = require('fs');
const path = require('path');

const content = 'xk-testing-' + new Date();

const fileDir = path.join(__dirname, '../file');
const filePath = path.join(fileDir, 'data.txt');

function createAndWriteFile() {
  if (!fs.existsSync(fileDir)) {
    fs.mkdirSync(fileDir, { recursive: true })
    console.log('create menu success: ', fileDir);
  }
  fs.writeFileSync(filePath, content, 'utf8')
  console.log('create file success: ', filePath);
  console.log('write content success: ', content);
} 

createAndWriteFile();

function readFile() {
  try {
    const data = fs.readFileSync(filePath, 'utf8')
    console.log('read file success: ', data);
    return data;
  } catch (error) {
    console.error('read file error: ', error);
    return null;
  }
}

readFile();