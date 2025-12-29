import { http } from '../api/http';

export async function login(email, password) {
  return http('/auth/login', { method: 'POST', body: { email, password } });
}

export async function logout() {
  return http('/auth/logout', { method: 'POST' });
}

export async function fetchMe() {
  return http('/auth/me'); // server reads token from cookie
}
export async function registerUser(email, password) {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Registration failed');
  }

  return res.json();
}
