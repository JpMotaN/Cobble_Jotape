const http = require('http');
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const port = 8080;
const mimes = {'.html':'text/html','.json':'application/json','.js':'text/javascript','.css':'text/css','.png':'image/png'};
http.createServer((req, res) => {
  let file = path.join(dir, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(file);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, {'Content-Type': mimes[ext] || 'text/plain'});
    res.end(data);
  });
}).listen(port, () => console.log('Server running on http://localhost:' + port));
