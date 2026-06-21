import { request } from './api';

export const carrosService = {
  list: () => request('/carros'),
  get: (id) => request(`/carros/${id}`),
  create: (data) =>
    request('/carros', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/carros/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    request(`/carros/${id}`, {
      method: 'DELETE',
    }),
};
