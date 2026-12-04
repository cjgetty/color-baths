import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
  ['/fonts/JetBrainsMono-Regular.woff2', ['fonts/JetBrainsMono-Regular.woff2', 'font/woff2']],
  ['/tests/navigation.html', ['tests/navigation.html', 'text/html']],
  ['/', ['index.html', 'text/html']],
  ['/index.html', ['index.html', 'text/html']],
  ['/studio.css', ['studio.css', 'text/css']],
  ['/studio.js', ['studio.js', 'text/javascript']],
  ['/print.js', ['print.js', 'text/javascript']],
]);

createServer(async (request, response) => {
  const asset = assets.get(request.url.split('?')[0]);
  if (!asset) {
    response.writeHead(404).end();
    return;
  }
  try {
    const file = await readFile(new URL(asset[0], import.meta.url));
    response.writeHead(200, { 'Content-Type': asset[1] + '; charset=utf-8' }).end(file);
  } catch {
    response.writeHead(500).end();
  }
}).listen(5182, '127.0.0.1', () => console.log('Color Baths: http://127.0.0.1:5182/'));
