import { sendJson } from '../utils/sendJson.js';

export async function bodyParser(req, res) {
  const methodsWithBody = ['POST','PUT','PATCH'];
  if (!methodsWithBody.includes(req.method)) { req.body = null; return; }

  const max = 1024 * 64; // 64 KB
  let size = 0;
  const chunks = [];

  await new Promise((resolve, reject) => {
    req.on('data', chunk => {
      size += chunk.length;
      if (size > max) { reject(new Error('Body too large')); return; }
      chunks.push(chunk);
    });
    req.on('end', resolve);
    req.on('error', reject);
  }).catch(err => {
    sendJson(res, 413, { message: err.message });
  });

  if (res.writableEnded) return;

  if (!chunks.length) { req.body = {}; return; }

  try {
    req.body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return sendJson(res, 400, { message: 'Invalid JSON body' });
  }
}
