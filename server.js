const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0];
  let safePath = path.normalize(urlPath);
  
  if (safePath === '/' || safePath === '\\') {
    safePath = '/index.html';
  }

  let filePath = path.join(__dirname, safePath);

  // Check if file exists directly
  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      serveFile(filePath, res);
      return;
    }

    // Try appending .html for clean URLs (e.g. /services -> /services.html)
    const htmlPath = filePath + '.html';
    fs.stat(htmlPath, (htmlErr, htmlStats) => {
      if (!htmlErr && htmlStats.isFile()) {
        serveFile(htmlPath, res);
        return;
      }

      // If directory, try index.html inside
      if (!err && stats.isDirectory()) {
        const dirIndex = path.join(filePath, 'index.html');
        fs.stat(dirIndex, (dirErr, dirStats) => {
          if (!dirErr && dirStats.isFile()) {
            serveFile(dirIndex, res);
            return;
          }
          send404(res);
        });
        return;
      }

      send404(res);
    });
  });
});

function serveFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      send404(res);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(data);
  });
}

function send404(res) {
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>404 - Page Not Found | Webbird Groups</title>
      <link rel="stylesheet" href="/styles.css">
      <style>
        body { display: flex; align-items: center; justify-content: center; min-height: 100vh; text-align: center; font-family: 'Plus Jakarta Sans', sans-serif; background: #090A0F; color: #fff; }
        .error-box { padding: 48px; border-radius: 24px; background: rgba(18,22,34,0.7); border: 1px solid rgba(255,255,255,0.1); max-width: 500px; }
        h1 { font-size: 4rem; color: #6366F1; margin-bottom: 8px; }
        p { color: #94A3B8; margin-bottom: 24px; }
      </style>
    </head>
    <body>
      <div class="error-box">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist or has drifted away.</p>
        <a href="/" class="btn btn-primary">Return to Homepage</a>
      </div>
    </body>
    </html>
  `);
}

server.listen(PORT, () => {
  console.log(`Webbird Groups server active at http://localhost:${PORT}`);
});
