const http = require('http');
const Router = require('./Router');
const { extendRequest } = require('./request');
const { extendResponse } = require('./response');

class Framework {
  constructor() {
    this.router = new Router();
    this.middlewares = []; // глобальные middleware (app.use)
  }

  use(middleware) {
    this.middlewares.push(middleware);
  }

  get(path, ...handlers) { this.router.addRoute('GET', path, handlers); }
  post(path, ...handlers) { this.router.addRoute('POST', path, handlers); }
  put(path, ...handlers) { this.router.addRoute('PUT', path, handlers); }
  patch(path, ...handlers) { this.router.addRoute('PATCH', path, handlers); }
  delete(path, ...handlers) { this.router.addRoute('DELETE', path, handlers); }

  listen(port, callback) {
    const server = http.createServer((req, res) => {
      extendRequest(req);
      extendResponse(res);
      this.handleRequest(req, res);
    });
    server.listen(port, callback);
    return server;
  }

  handleRequest(req, res) {
    const match = this.router.match(req.method, req.url.split('?')[0]);

    if (!match) {
      res.status(404).json({ error: 'Route not found' });
      return;
    }

    req.params = match.params;

    // объединяем: глобальные middleware + handlers конкретного роута
    const chain = [...this.middlewares, ...match.handlers];
    let index = 0;

    const next = (err) => {
      if (err) {
        return this.handleError(err, req, res);
      }
      const handler = chain[index++];
      if (!handler) return; // цепочка закончилась
      try {
        handler(req, res, next);
      } catch (e) {
        this.handleError(e, req, res);
      }
    };

    next();
  }

  handleError(err, req, res) {
    console.error(err);
    if (!res.headersSent) {
      res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = Framework;