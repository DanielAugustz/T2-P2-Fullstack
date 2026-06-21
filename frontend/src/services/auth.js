import { request } from './api';

export async function login(email, senha) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha }),
  });
}

export async function register(nome, email, senha) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ nome, email, senha }),
  });
}
