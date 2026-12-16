const http = require('http');

const PORT = 3000;

let data = 'Hello World';

const server = http.createServer((req, res) => {

    console.log(`Request received: ${req.method} ${req.url}`);

    // Set response header
    res.setHeader('Content-Type', 'text/plain');

    // =========================
    // GET - Read Data
    // =========================
    if (req.method === 'GET' && req.url === '/data') {

        res.statusCode = 200;
        res.end(data);
    }

    // =========================
    // POST - Create Data
    // =========================
    else if (req.method === 'POST' && req.url === '/data') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {

            data = body;

            res.statusCode = 201;
            res.end('Data created: ' + data);
        });
    }

    // =========================
    // PUT - Update Data
    // =========================
    else if (req.method === 'PUT' && req.url === '/data') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {

            data = body;

            res.statusCode = 200;
            res.end('Data updated: ' + data);
        });
    }

    // =========================
    // DELETE - Delete Data
    // =========================
    else if (req.method === 'DELETE' && req.url === '/data') {

        data = '';

        res.statusCode = 200;
        res.end('Data deleted');
    }

    // =========================
    // Route Not Found
    // =========================
    else {

        res.statusCode = 404;
        res.end('Route not found');
    }

});

// Start server
server.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});