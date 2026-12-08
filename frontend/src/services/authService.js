import api from './api';

export async function registerStudent(payload) {
  const { data } = await api.post('/auth/register', payload);
  return data;
}

export async function loginStudent(payload) {
  const { data } = await api.post('/auth/login', payload);
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await api.get('/auth/me');
  return data;
}

export async function updateStudentProfile(payload) {
  const { data } = await api.put('/auth/profile', payload);
  return data;
}

export async function requestPasswordReset(email) {
  const { data } = await api.post('/auth/forgot-password', { email });
  return data;
}

export async function resetStudentPassword(payload) {
  const { data } = await api.post('/auth/reset-password', payload);
  return data;
}
