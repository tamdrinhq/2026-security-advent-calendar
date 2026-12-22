// Imitates GitHub Pages: sub-folder address, 404.html for anything missing, and
// only the files that pages.yml publishes (so an unpublished file fails a test).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = '/2026-security-advent-calendar/';
const published = /^(index\.html|404\.html|favicon\.ico|assets\/.+|data\/.+)$/;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};

http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const rel = pathname.startsWith(base) ? pathname.slice(base.length) || 'index.html' : '';
  const file = path.join(root, rel);
  const found = published.test(rel) && file.startsWith(root + path.sep) && fs.statSync(file, { throwIfNoEntry: false })?.isFile();
  const target = found ? file : path.join(root, '404.html');
  res.writeHead(found ? 200 : 404, { 'Content-Type': types[path.extname(target)] ?? 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
}).listen(4173, '127.0.0.1');
