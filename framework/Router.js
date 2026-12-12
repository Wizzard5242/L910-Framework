class Router {
  constructor() {
    this.routes = []; // { method, path, paramNames, regex, handlers }
  }

  addRoute(method, path, handlers) {
    const paramNames = [];
    // превращаем "/cars/:id" в регулярку /^\/cars\/([^/]+)$/
    const regexPath = path
      .replace(/:[a-zA-Z0-9_]+/g, (match) => {
        paramNames.push(match.slice(1)); // убираем ":"
        return '([^/]+)';
      });
    const regex = new RegExp(`^${regexPath}$`);

    this.routes.push({ method, path, paramNames, regex, handlers });
  }

  match(method, url) {
    for (const route of this.routes) {
      if (route.method !== method) continue;
      const result = route.regex.exec(url);
      if (result) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = result[i + 1];
        });
        return { handlers: route.handlers, params };
      }
    }
    return null;
  }
}

module.exports = Router;