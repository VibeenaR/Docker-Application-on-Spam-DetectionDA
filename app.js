const http = require('http');
const fs = require('fs');

const hostname = '0.0.0.0';
const port = 3000;

// Simple spam keywords
const spamWords = ["win", "free", "offer", "money", "prize"];

const server = http.createServer((req, res) => {
  if (req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const message = body.toLowerCase();

      let isSpam = spamWords.some(word => message.includes(word));

      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end(isSpam ? "Spam Message ❌" : "Not Spam ✅");
    });
  } else {
    fs.readFile('./public/index.html', (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}`);
});