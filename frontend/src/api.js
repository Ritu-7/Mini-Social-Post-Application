const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// One helper for every request; adds the token if logged in
export async function api(path, body) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE}/api${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) { localStorage.clear(); location.reload(); }
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
