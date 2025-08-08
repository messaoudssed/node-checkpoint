// files.js
const fs = require('fs');

// Write file
fs.writeFileSync('welcome.txt', 'Hello Node', 'utf8');

// Read file
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log('File contents:', data);
