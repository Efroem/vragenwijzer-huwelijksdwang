'use strict';
/*
 * Kleine lokale server voor dist\ (alleen ingebouwde Node-modules).
 *   npm run serve            → http://127.0.0.1:4173/
 *   PORT=8080 npm run serve  → andere poort
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 4173;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

const server = http.createServer((req, res) => {
  let pad;
  try {
    pad = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch (e) {
    res.writeHead(400);
    return res.end('Bad request');
  }
  let bestand = path.normalize(path.join(ROOT, pad));
  if (!bestand.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  if (fs.existsSync(bestand) && fs.statSync(bestand).isDirectory()) bestand = path.join(bestand, 'index.html');
  if (!fs.existsSync(bestand)) {
    res.writeHead(404, { 'Content-Type': TYPES['.html'] });
    return fs.createReadStream(path.join(ROOT, '404.html')).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(bestand).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(bestand).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => console.log(`Site op http://127.0.0.1:${PORT}/ (stop met Ctrl+C)`));
