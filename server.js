'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {URL} = require('node:url');

const defaultRoot = path.join(__dirname, 'dist');
const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.webp', 'image/webp'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.gif', 'image/gif'],
  ['.ico', 'image/x-icon'],
  ['.mp3', 'audio/mpeg'],
  ['.wav', 'audio/wav'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2']
]);

function requestPath(requestUrl) {
  let pathname;
  try {
    pathname = new URL(requestUrl || '/', 'http://127.0.0.1').pathname;
    pathname = decodeURIComponent(pathname);
  } catch {
    const error = new Error('Invalid URL');
    error.statusCode = 400;
    throw error;
  }
  return pathname;
}

function resolveFile(root, pathname) {
  const relativePath = pathname === '/' || pathname.endsWith('/')
    ? path.join(pathname, 'index.html')
    : pathname;
  const filePath = path.resolve(root, `.${relativePath}`);
  const relative = path.relative(root, filePath);
  if (relative.startsWith('..' + path.sep) || relative === '..' || path.isAbsolute(relative)) {
    const error = new Error('Path outside static root');
    error.statusCode = 403;
    throw error;
  }
  return filePath;
}

function sendText(response, statusCode, message, headers = {}) {
  const body = Buffer.from(message);
  response.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': body.length,
    ...headers
  });
  response.end(response.req.method === 'HEAD' ? undefined : body);
}

function createStaticServer({root = defaultRoot} = {}) {
  const staticRoot = path.resolve(root);
  return http.createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      sendText(response, 405, 'Method Not Allowed', {Allow: 'GET, HEAD'});
      return;
    }

    let filePath;
    try {
      filePath = resolveFile(staticRoot, requestPath(request.url));
    } catch (error) {
      sendText(response, error.statusCode || 400, error.statusCode === 403 ? 'Forbidden' : 'Bad Request');
      return;
    }

    fs.stat(filePath, (statError, stats) => {
      if (statError || !stats.isFile()) {
        sendText(response, 404, 'Not Found');
        return;
      }
      const contentType = mimeTypes.get(path.extname(filePath).toLowerCase()) || 'application/octet-stream';
      response.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      if (request.method === 'HEAD') {
        response.end();
        return;
      }
      fs.createReadStream(filePath).on('error', () => {
        if (!response.headersSent) sendText(response, 500, 'Internal Server Error');
        else response.destroy();
      }).pipe(response);
    });
  });
}

function startServer({host = process.env.HOST || '127.0.0.1', port = process.env.PORT || 4173, root = defaultRoot} = {}) {
  const server = createStaticServer({root});
  return new Promise((resolve, reject) => {
    const onError = error => {
      server.removeListener('listening', onListening);
      reject(error);
    };
    const onListening = () => {
      server.removeListener('error', onError);
      const address = server.address();
      resolve({server, host, port: typeof address === 'object' && address ? address.port : port});
    };
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(Number(port), host);
  });
}

if (require.main === module) {
  startServer().then(({server, host, port}) => {
    console.log(`字词保卫战 Web 服务已启动：http://${host}:${port}/`);
    const close = () => server.close(() => process.exit(0));
    process.once('SIGINT', close);
    process.once('SIGTERM', close);
  }).catch(error => {
    console.error(`Web 服务启动失败：${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = {createStaticServer, startServer, resolveFile, mimeTypes};
