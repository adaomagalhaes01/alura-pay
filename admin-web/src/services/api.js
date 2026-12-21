import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL;
export const api = axios.create({ baseURL, timeout: 15000, headers: { 'Content-Type': 'application/json' } });
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('alura-access-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use((response) => response, async (error) => {
  const original = error.config;
  const refreshToken = sessionStorage.getItem('alura-refresh-token');
  if (error.response?.status === 401 && refreshToken && !original._retry && !original.url?.includes('/auth/refresh')) {
    original._retry = true;
    try {
      const { data } = await api.post('/auth/refresh', { refreshToken });
      sessionStorage.setItem('alura-access-token', data.accessToken);
      sessionStorage.setItem('alura-refresh-token', data.refreshToken);
      original.headers.Authorization = `Bearer ${data.accessToken}`;
      return api(original);
    } catch { sessionStorage.clear(); window.location.assign('/login'); }
  }
  return Promise.reject(error);
});

export async function loginAdmin(credentials) {
  if (baseURL) {
    const { data } = await api.post('/auth/admin/login', credentials);
    if (!['super_admin','admin','finance','support','operator_manager'].includes(data.user?.role)) throw new Error('Esta conta não tem permissões administrativas.');
    sessionStorage.setItem('alura-access-token', data.accessToken);
    sessionStorage.setItem('alura-refresh-token', data.refreshToken);
    return { role: data.user.role };
  }
  // Local-only demo account. Never enabled when an API base URL is configured.
  if (credentials.email === 'admin.demo@alura.ao' && credentials.password === 'AluraDemo2026!') return { role: 'admin' };
  throw new Error('Acesso restrito. Usa a conta DEMO indicada no README ou configura a API administrativa.');
}

export async function logoutAdmin() {
  const refreshToken = sessionStorage.getItem('alura-refresh-token');
  if (baseURL && refreshToken) await api.post('/auth/logout', { refreshToken });
  sessionStorage.clear();
}
