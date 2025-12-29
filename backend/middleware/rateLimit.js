const ipKey = (req) => (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString();

export function rateLimit({ windowMs = 60_000, max = 100 } = {}) {
  const store = new Map();

  setInterval(() => store.clear(), windowMs).unref();

  return (req, res) => {
    const key = ipKey(req);
    const count = (store.get(key) || 0) + 1;
    store.set(key, count);
    if (count > max) {
      res.writeHead(429, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Too Many Requests' }));
      return false;
    }
    return true;
  };
}
