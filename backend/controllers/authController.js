import { sendJson } from '../utils/sendJson.js';
import { validateLogin } from '../middleware/validate.js';
import { getPool } from '../db/index.js';
import bcrypt from 'bcryptjs';
import { signJwt } from '../auth/jwt.js';
import { parseCookies } from '../utils/parseCookies.js';

const COOKIE_NAME = process.env.JWT_COOKIE_NAME || 'token';
const EXPIRES = process.env.JWT_EXPIRES || '1h';

export async function login(req, res) {
  const { email, password } = req.body || {};
  const err = validateLogin({ email, password });
  if (err) return sendJson(res, 400, { message: err });

  // 🔥 DUMMY LOGIN MODE
  if (process.env.DUMMY_LOGIN === "true") {
    const token = signJwt(
      { sub: "dev-user", email: email || "dev@example.com" },
      { expiresIn: EXPIRES }
    );

    const isProd = process.env.NODE_ENV === "production";

    const cookie = [
      `${COOKIE_NAME}=${token}`,
      `HttpOnly`,
      `Path=/`,
      `SameSite=Strict`,
      `Max-Age=3600`,
      isProd ? `Secure` : ''
    ].filter(Boolean).join("; ");

    res.setHeader("Set-Cookie", cookie);

    return sendJson(res, 200, {
      user: {
        id: "dev-user",
        email: email || "dev@example.com",
        dummy: true
      }
    });
  }

  // 🌐 REAL LOGIN BELOW (unchanged)
  const ps = (await getPool).request();
  ps.input('email', email);
  const result = await ps.query(`
    SELECT TOP 1 id, email, hashed_password
    FROM users
    WHERE email = @email
  `);

  const user = result.recordset?.[0];
  if (!user) return sendJson(res, 401, { message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.hashed_password);
  if (!ok) return sendJson(res, 401, { message: 'Invalid credentials' });

  const token = signJwt({ sub: String(user.id), email: user.email }, { expiresIn: EXPIRES });

  const isProd = process.env.NODE_ENV === 'production';
  const cookie = [
    `${COOKIE_NAME}=${token}`,
    `HttpOnly`,
    `Path=/`,
    `SameSite=Strict`,
    `Max-Age=3600`,
    isProd ? `Secure` : ''
  ].filter(Boolean).join('; ');

  res.setHeader('Set-Cookie', cookie);
  return sendJson(res, 200, { user: { id: user.id, email: user.email } });
}


export async function logout(req, res) {
  const isProd = process.env.NODE_ENV === 'production';
  const cookie = [
    `${COOKIE_NAME}=`,
    `HttpOnly`,
    `Path=/`,
    `SameSite=Strict`,
    `Max-Age=0`,
    isProd ? `Secure` : ''
  ].filter(Boolean).join('; ');
  res.setHeader('Set-Cookie', cookie);
  return sendJson(res, 200, { message: 'Logged out' });
}

export async function me(req, res) {
  // verifyJwt injected req.user when successful
  return sendJson(res, 200, { user: req.user });
}
export async function register(req, res) {
  const { email, password } = req.body || {};

  // Basic validation
  if (!email || !password) {
    return sendJson(res, 400, { message: 'Email and password are required' });
  }

  try {
    const ps = (await getPool).request();
    ps.input('email', email);

    // Check if user exists
    const existing = await ps.query(`
      SELECT TOP 1 id FROM users WHERE email = @email
    `);

    if (existing.recordset.length > 0) {
      return sendJson(res, 409, { message: 'Email already registered' });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Insert
    const insertReq = (await getPool).request();
    insertReq.input('email', email);
    insertReq.input('hashed_password', hashed);

    const inserted = await insertReq.query(`
      INSERT INTO users (email, hashed_password)
      OUTPUT inserted.id, inserted.email
      VALUES (@email, @hashed_password)
    `);

    const user = inserted.recordset[0];

    // Generate JWT (optional auto-login on register)
    const token = signJwt(
      { sub: String(user.id), email: user.email },
      { expiresIn: EXPIRES }
    );

    const isProd = process.env.NODE_ENV === 'production';
    const cookie = [
      `${COOKIE_NAME}=${token}`,
      `HttpOnly`,
      `Path=/`,
      `SameSite=Strict`,
      `Max-Age=3600`,
      isProd ? `Secure` : ''
    ].filter(Boolean).join('; ');

    // Set cookie so user is instantly logged in
    res.setHeader('Set-Cookie', cookie);

    return sendJson(res, 201, {
      user: {
        id: user.id,
        email: user.email
      }
    });

  } catch (err) {
    console.error('REGISTER ERROR:', err);
    return sendJson(res, 500, { message: 'Server error' });
  }
}

