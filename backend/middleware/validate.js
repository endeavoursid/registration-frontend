export function validateLogin({ email, password }) {
  if (typeof email !== 'string' || typeof password !== 'string') return 'Invalid payload';
  const e = email.trim();
  if (!e || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return 'Invalid email';
  if (password.length < 6) return 'Password too short';
  return null;
}
