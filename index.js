const express = require('express');
const path = require('node:path');

const app = express();
const port = Number(process.env.PORT) || 3000;
const publicDirectory = __dirname;
app.use(express.static(path.join(publicDirectory, 'public')));

app.get('/check-syntax.js', (request, response) => {
  response.sendFile(path.join(__dirname, 'check-syntax.js'));
});

app.get('/port.js', (request, response) => {
  response.sendFile(path.join(__dirname, 'port.js'));
});

app.get('/', (request, response) => {
  response.sendFile(path.join(publicDirectory, 'index.html'));
});

app.use(express.static(publicDirectory));

app.listen(port, () => {
  console.log(`Portfolio server http://localhost:${port}`);
});
