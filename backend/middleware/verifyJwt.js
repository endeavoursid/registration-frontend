import { parseCookies } from '../utils/parseCookies.js';
import { verifyJwt as verifyToken } from '../auth/jwt.js';
import { sendJson } from '../utils/sendJson.js';

const COOKIE_NAME = process.env.JWT_COOKIE_NAME || 'token';

/**
 * Read JWT from httpOnly cookie and validate it.
 */
async function authenticate(req, res) {
  try {
    const cookies = parseCookies(req.headers.cookie || '');
    const token = cookies[COOKIE_NAME];

    if (!token) {
      sendJson(res, 401, { message: 'Unauthorized: Missing token' });
      return null;
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    return decoded;
  } catch (e) {
    sendJson(res, 401, { message: 'Unauthorized: Invalid token' });
    return null;
  }
}

export { authenticate };
