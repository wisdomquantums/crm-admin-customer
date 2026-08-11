const BASE_URL = "http://localhost:5000/api";

/**
 * POST /api/auth/login
 */
export async function loginRequest(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed. Please try again.");
  }

  return data; // { success, token, user }
}

/**
 * GET /api/auth/me — verify token and get current user
 */
export async function getMeRequest(token) {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Session expired.");
  }

  return data; // { success, user }
}

/**
 * POST /api/auth/logout
 */
export async function logoutRequest(token) {
  await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
}
