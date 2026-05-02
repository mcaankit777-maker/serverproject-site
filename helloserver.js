import http from 'http';

const server = http.createServer((req, res) => {
    if (req.url === '/favicon.ico') {
        res.writeHead(404);
        res.end();
        return;
    }

    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1><center>Hello World !!!</center></h1>');
    } else if (req.url === '/api') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const data = {
            message: 'Hello From the API\nThis is a new line',
            status: 'success',
            timeStamp: new Date().toISOString()
        };
        res.end(JSON.stringify(data, null, 2)); // Properly stringify the object
    }
});

server.listen(2323, () => {
    console.log('Server running at http://localhost:2323');
});
