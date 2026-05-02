// time.js
import http from 'http';

const server = http.createServer((req, res) => {
  if (req.url === '/favicon.ico') {
    res.writeHead(204); // No Content
    res.end();
    return;
  }

  if (req.url === '/time') {
    const currentTime = new Date().toLocaleString();
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<h1 style="font-size: 48px; text-align: center;">${currentTime}</h1>`);
    return;
  }

  // Handle other routes
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

// ✅ server.listen should be outside the request handler
server.listen(7000, () => {
  console.log('Server running at http://localhost:7000/');
});
