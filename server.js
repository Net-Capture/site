'use strict';

// Napture website server (napture.xyz).
// Plain Node.js, no npm dependencies. Serves the static site from this folder.

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = __dirname;
const DEFAULTS = {
  host: '0.0.0.0',
  port: 8792
};

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

function parsePort(value) {
  const port = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(port) && port > 0 && port <= 65535 ? port : DEFAULTS.port;
}

function loadConfig(env = process.env) {
  return {
    host: typeof env.HOST === 'string' && env.HOST.trim() ? env.HOST.trim() : DEFAULTS.host,
    port: parsePort(env.PORT)
  };
}

function resolveStaticPath(publicDir, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch (error) {
    return null;
  }
  if (decoded.includes('\0')) return null;

  const relative = decoded === '/' ? '/index.html' : decoded;
  const normalized = path.posix.normalize(relative);
  if (!normalized.startsWith('/') || normalized.includes('..')) return null;

  // Never serve repository or editor state. .well-known stays public.
  const segments = normalized.split('/').filter(Boolean);
  if (segments.some((segment) => segment.startsWith('.') && segment !== '.well-known')) {
    return null;
  }

  const root = path.resolve(publicDir);
  const target = path.resolve(root, `.${normalized}`);
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  return target;
}

async function findFile(publicDir, pathname) {
  const candidates = [];
  const target = resolveStaticPath(publicDir, pathname);
  if (!target) return null;
  candidates.push(target);

  if (!path.extname(pathname) && !pathname.endsWith('/')) {
    const htmlTarget = resolveStaticPath(publicDir, `${pathname}.html`);
    if (htmlTarget) candidates.push(htmlTarget);
  }

  for (const candidate of candidates) {
    try {
      const stat = await fs.promises.stat(candidate);
      if (stat.isFile()) return { target: candidate, stat };
    } catch (error) {
      // Try the next candidate.
    }
  }
  return null;
}

async function serveStatic(req, res, publicDir, pathname) {
  const found = await findFile(publicDir, pathname);
  if (!found) return false;

  const ext = path.extname(found.target).toLowerCase();
  const type = CONTENT_TYPES[ext] || 'application/octet-stream';

  res.statusCode = 200;
  res.setHeader('Content-Type', type);
  res.setHeader('Content-Length', found.stat.size);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const revalidate = ext === '.html' || ext === '.css' || ext === '.js' || ext === '.json';
  res.setHeader('Cache-Control', revalidate ? 'no-cache' : 'public, max-age=300');

  if (req.method === 'HEAD') {
    res.end();
    return true;
  }

  await new Promise((resolve) => {
    const stream = fs.createReadStream(found.target);
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    stream.on('error', () => {
      if (!res.headersSent) res.statusCode = 500;
      res.end();
      done();
    });
    res.on('finish', done);
    res.on('close', done);
    stream.pipe(res);
  });
  return true;
}

function createSiteServer(options = {}) {
  const publicDir = options.publicDir || PUBLIC_DIR;

  return http.createServer((req, res) => {
    const method = req.method || 'GET';

    if (method !== 'GET' && method !== 'HEAD') {
      res.statusCode = 405;
      res.setHeader('Allow', 'GET, HEAD');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end('Method not allowed');
      return;
    }

    let pathname;
    try {
      pathname = new URL(req.url || '/', 'http://localhost').pathname;
    } catch (error) {
      pathname = '/';
    }

    serveStatic(req, res, publicDir, pathname)
      .then((served) => {
        if (served) return;
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        if (method === 'HEAD') res.end();
        else res.end('Not found');
      })
      .catch(() => {
        if (res.headersSent) {
          res.end();
          return;
        }
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        if (method === 'HEAD') res.end();
        else res.end('Internal server error');
      });
  });
}

if (require.main === module) {
  const config = loadConfig();
  const server = createSiteServer();

  server.listen(config.port, config.host, () => {
    console.log(`Napture site listening on http://${config.host}:${config.port}`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
    // Do not wait forever for keep-alive connections on a restart.
    setTimeout(() => process.exit(0), 5000).unref();
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

module.exports = {
  createSiteServer,
  resolveStaticPath,
  loadConfig
};
