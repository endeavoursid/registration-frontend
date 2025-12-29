import fs from 'fs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const keysDir = path.join(__dirname, 'keys');

// Load RSA keys (PEM). In real projects, use a secrets manager.
const privateKey = fs.readFileSync(path.join(keysDir, 'private.key'), 'utf8');
const publicKey  = fs.readFileSync(path.join(keysDir, 'public.key'), 'utf8');

export function signJwt(payload, opts = {}) {
  return jwt.sign(payload, privateKey, { algorithm: 'RS256', ...opts });
}

export function verifyJwt(token) {
  return jwt.verify(token, publicKey, { algorithms: ['RS256'] });
}
