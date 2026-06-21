import { request } from './api';

export const motosService = {
  list: () => request('/motos'),
  get: (id) => request(`/motos/${id}`),
  create: (data) =>
    request('/motos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/motos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    request(`/motos/${id}`, {
      method: 'DELETE',
    }),
};
