import api, { setAuthToken } from './axios.js';

export async function register(payload) {
  const { data } = await api.post('/auth/register', payload);
  return data;
}

export async function login(payload) {
  const { data } = await api.post('/auth/login', payload);
  setAuthToken(data.token);
  return data;
}

export async function me(token) {
  setAuthToken(token);
  const { data } = await api.get('/auth/me');
  return data;
}


