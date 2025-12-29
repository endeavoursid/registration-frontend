export function cors(req, res) {
  const origin = req.headers.origin;
  const allowed = (process.env.CORS_ORIGIN || '').split(',').map(s => s.trim());
  const okOrigin = origin && allowed.includes(origin);

  if (okOrigin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return false; // handled
  }
  return true;
}
