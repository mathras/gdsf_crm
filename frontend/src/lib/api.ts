import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/stores/auth.store';
import { useCompanyStore } from '@/stores/company.store';

const baseURL = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000') + '/api';

export const api = axios.create({ baseURL });

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const { accessToken } = useAuthStore.getState();
  const { activeCompanyId } = useCompanyStore.getState();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  if (activeCompanyId) {
    config.headers['X-Company-Id'] = activeCompanyId;
  }
  return config;
});

let refreshPromise: Promise<void> | null = null;

async function refresh(): Promise<void> {
  const { refreshToken, setTokens, clear } = useAuthStore.getState();
  if (!refreshToken) {
    clear();
    throw new Error('no refresh token');
  }
  try {
    const res = await axios.post(`${baseURL}/auth/refresh`, { refreshToken });
    setTokens(res.data.accessToken, res.data.refreshToken);
  } catch (e) {
    clear();
    throw e;
  }
}

api.interceptors.response.use(
  (r) => r,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retried?: boolean };
    if (error.response?.status === 401 && !original._retried && original.url !== '/auth/refresh') {
      original._retried = true;
      try {
        refreshPromise = refreshPromise ?? refresh().finally(() => (refreshPromise = null));
        await refreshPromise;
        const { accessToken } = useAuthStore.getState();
        if (accessToken) original.headers.Authorization = `Bearer ${accessToken}`;
        return api.request(original);
      } catch {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);
