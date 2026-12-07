// Serve only application files, bound to loopback. This is not a production server.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const allowed = /^(?:\/(?:index\.html|favicon\.svg)|\/(?:scripts|styles|data)\/[a-z0-9._-]+\.(?:js|css))$/i;
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };

http.createServer((req, res) => {
  const pathname = (req.url || '').split('?')[0];
  const asset = pathname === '/' ? '/index.html' : pathname;
  if (!allowed.test(asset)) {
    res.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(root, asset), (err, data) => {
    if (err) res.writeHead(404).end();
    else res.writeHead(200, { 'Content-Type': mime[path.extname(asset)], 'Cache-Control': 'no-store' }).end(data);
  });
}).listen(4173, '127.0.0.1');
