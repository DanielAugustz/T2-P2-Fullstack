import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '../context/AuthContext';
import Alert from './ui/Alert';
import Loading from './ui/Loading';
import Modal from './ui/Modal';

export default function ResourceCrud({
  title,
  columns,
  fields,
  service,
  getItemId,
  emptyMessage = 'Nenhum registro.',
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const data = await service.list();
      setItems(data);
    } catch (err) {
      showAlert('error', err instanceof ApiError ? err.message : 'Erro ao carregar');
    } finally {
      setLoading(false);
    }
  }, [service]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const openCreate = () => {
    const initial = {};
    fields.forEach((f) => {
      initial[f.name] = f.defaultValue ?? '';
    });
    setFormData(initial);
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    const initial = {};
    fields.forEach((f) => {
      initial[f.name] = item[f.name] ?? '';
    });
    setFormData(initial);
    setEditingItem(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildPayload = () => {
    const payload = {};
    fields.forEach((f) => {
      let value = formData[f.name];
      if (f.type === 'number') {
        value = value === '' ? undefined : Number(value);
      } else if (typeof value === 'string') {
        value = value.trim();
        if (value === '' && !f.required) value = undefined;
      }
      if (value !== undefined) payload[f.name] = value;
    });
    return payload;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = buildPayload();
      if (editingItem) {
        await service.update(getItemId(editingItem), payload);
        showAlert('success', 'Atualizado com sucesso.');
      } else {
        await service.create(payload);
        showAlert('success', 'Criado com sucesso.');
      }
      closeModal();
      loadItems();
    } catch (err) {
      showAlert('error', err instanceof ApiError ? err.message : 'Erro ao salvar');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm('Excluir este registro?')) return;
    try {
      await service.remove(getItemId(item));
      showAlert('success', 'Excluído com sucesso.');
      loadItems();
    } catch (err) {
      showAlert('error', err instanceof ApiError ? err.message : 'Erro ao excluir');
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-lg font-semibold">{title}</h1>
        <button type="button" onClick={openCreate} className="btn btn-primary">
          Novo
        </button>
      </div>

      {alert && (
        <div className="mb-4">
          <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
        </div>
      )}

      {loading ? (
        <Loading />
      ) : (
        <div className="overflow-x-auto border border-gray-300 bg-white">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-gray-300 bg-gray-50">
              <tr>
                {columns.map((col) => (
                  <th key={col.key} className="px-3 py-2 font-medium">
                    {col.label}
                  </th>
                ))}
                <th className="px-3 py-2 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-3 py-6 text-center text-gray-500">
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={getItemId(item)} className="border-t border-gray-200">
                    {columns.map((col) => (
                      <td key={col.key} className="px-3 py-2">
                        {col.render ? col.render(item) : item[col.key] ?? '—'}
                      </td>
                    ))}
                    <td className="px-3 py-2">
                      <button type="button" onClick={() => openEdit(item)} className="btn mr-2">
                        Editar
                      </button>
                      <button type="button" onClick={() => handleDelete(item)} className="btn btn-danger">
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={modalOpen}
        title={editingItem ? 'Editar' : 'Novo'}
        onClose={closeModal}
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-1 block text-sm">
                {field.label}
                {field.required && ' *'}
              </label>
              {field.type === 'select' ? (
                <select
                  id={field.name}
                  required={field.required}
                  className="input-field"
                  value={formData[field.name] ?? ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                >
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.name}
                  type={field.type || 'text'}
                  required={field.required}
                  min={field.min}
                  max={field.max}
                  maxLength={field.maxLength}
                  className="input-field"
                  value={formData[field.name] ?? ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                />
              )}
            </div>
          ))}

          <div className="flex gap-2 pt-2">
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting ? 'Salvando...' : 'Salvar'}
            </button>
            <button type="button" onClick={closeModal} className="btn">
              Cancelar
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
