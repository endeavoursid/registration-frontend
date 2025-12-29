import 'dotenv/config';
import http from 'http';
import { requestHandler } from './requestHandler.js';
import { rateLimit } from './middleware/rateLimit.js';

const PORT = process.env.PORT || 8080;

// Simple global rate-limit wrapper
const limiter = rateLimit({ windowMs: 60_000, max: 120 });

const server = http.createServer(async (req, res) => {
  if (!limiter(req, res)) return; // already handled (429)
  try {
    await requestHandler(req, res);
  } catch (e) {
    console.error('Fatal error:', e);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
});

server.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
