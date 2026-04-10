const http = require('http');
const url = require('url');

// import & declare the file operations
const {
    createFile,
    readFile,
    updateFile,
    deleteFile
} = require('./fileController');

// Create HTTP Server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const { pathname, query } = parsedUrl;

    res.setHeader('Content-Type', 'application/json');

    let result;

    if (pathname === '/create-file') {
        result = createFile(query.name, query.content || '');

    } else if (pathname === '/read-file') {
        result = readFile(query.name);

    } else if (pathname === '/update-file') {
        result = updateFile(query.name, query.content || '');

    } else if (pathname === '/delete-file') {
        result = deleteFile(query.name);

    } else {
        result = { success: false, message: 'Route not found' };
    }

    res.end(JSON.stringify(result));
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});