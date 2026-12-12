const url = require('url');

function extendRequest(req) {
  const parsedUrl = url.parse(req.url, true);
  req.query = parsedUrl.query; // объект с query-параметрами

  // парсинг тела запроса (аналог body-parser) из потока
  req.getBody = () => {
    return new Promise((resolve, reject) => {
      let chunks = [];
      req.on('data', (chunk) => chunks.push(chunk));
      req.on('end', () => {
        if (chunks.length === 0) return resolve({});
        try {
          const raw = Buffer.concat(chunks).toString();
          resolve(raw ? JSON.parse(raw) : {});
        } catch (e) {
          reject(e);
        }
      });
      req.on('error', reject);
    });
  };
}

module.exports = { extendRequest };