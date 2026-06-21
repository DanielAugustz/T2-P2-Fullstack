import { request } from './api';

export const usuariosService = {
  list: () => request('/usuarios'),
  get: (id) => request(`/usuarios/${id}`),
  create: (data) =>
    request('/usuarios', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/usuarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    request(`/usuarios/${id}`, {
      method: 'DELETE',
    }),
};
