import { request } from './api';

export const marcasRoupaService = {
  list: () => request('/marcas-roupa'),
  get: (id) => request(`/marcas-roupa/${id}`),
  create: (data) =>
    request('/marcas-roupa', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/marcas-roupa/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    request(`/marcas-roupa/${id}`, {
      method: 'DELETE',
    }),
};
