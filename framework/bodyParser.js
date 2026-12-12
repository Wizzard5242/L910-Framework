function bodyParserMiddleware() {
  return async (req, res, next) => {
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      try {
        req.body = await req.getBody();
      } catch (e) {
        return next(e);
      }
    }
    next();
  };
}

module.exports = bodyParserMiddleware;