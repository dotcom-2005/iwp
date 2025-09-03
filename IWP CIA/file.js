var fs = require('fs');
var http = require('http');

var server = http.createServer(function (req, res) {
    fs.readFile('1.html', function (err, data) {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/html'});
            res.end('Error reading file\n');
            return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' }); // since file is HTML
        res.end(data);
    });
});

server.listen(8083);

console.log(`Server running at http://localhost:8083/`);
