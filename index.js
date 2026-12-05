const express = require('express');
const path = require('node:path');

const app = express();
const port = Number(process.env.PORT) || 3000;
const publicDirectory = __dirname;
app.use(express.static(path.join(__dirname,"public")));

app.get('/', (request, response) => {
  response.sendFile(path.join(publicDirectory, 'index.html'));
});

app.use(express.static(publicDirectory));

app.listen(port, () => {
  console.log(`Portfolio server http://localhost:${port}`);
});
