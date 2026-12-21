const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const TOKEN_KEY = 'kn_admin_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;
  let res;
  try {
    res = await fetch(`${BASE}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('تعذر الاتصال بالخادم، حاول مرة أخرى');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (auth && res.status === 401) { clearToken(); window.dispatchEvent(new Event('kn-logout')); }
    const msg = Array.isArray(data.message) ? data.message[0] : data.message;
    throw new Error(msg || 'حدث خطأ غير متوقع');
  }
  return data;
}

export const submitMessage = (payload) => request('/messages', { method: 'POST', body: payload });
export const login = (email, password) => request('/auth/login', { method: 'POST', body: { email, password } });
export const fetchStats = () => request('/messages/stats', { auth: true });
export const fetchMessages = (params = {}) => {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString();
  return request(`/messages${qs ? `?${qs}` : ''}`, { auth: true });
};
export const updateMessageStatus = (id, status) =>
  request(`/messages/${id}/status`, { method: 'PATCH', body: { status }, auth: true });
