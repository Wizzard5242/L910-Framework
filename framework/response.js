function extendResponse(res) {
  res.status = function (code) {
    res.statusCode = code;
    return res; // чтобы можно было делать res.status(200).json(...)
  };

  res.send = function (data) {
    if (typeof data === 'object') {
      return res.json(data);
    }
    res.setHeader('Content-Type', 'text/plain');
    res.end(String(data));
  };

  res.json = function (data) {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
  };
}

module.exports = { extendResponse };