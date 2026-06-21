import { useCallback, useEffect, useState } from 'react';
import { useAuth, ApiError } from '../context/AuthContext';
import { usuariosService } from '../services/usuarios';
import Alert from '../components/ui/Alert';
import Loading from '../components/ui/Loading';
import Modal from '../components/ui/Modal';

export default function Usuarios() {
  const { user, isAdmin, updateUser } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ nome: '', email: '', senha: '', role: 'user' });
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  const loadUsuarios = useCallback(async () => {
    setLoading(true);
    try {
      const data = await usuariosService.list();
      setUsuarios(data);
    } catch (err) {
      showAlert('error', err instanceof ApiError ? err.message : 'Erro ao carregar');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsuarios();
  }, [loadUsuarios]);

  const canEdit = (usuario) => isAdmin || usuario.id === user?.id;
  const canDelete = () => isAdmin;

  const openCreate = () => {
    setFormData({ nome: '', email: '', senha: '', role: 'user' });
    setEditingUser(null);
    setModalOpen(true);
  };

  const openEdit = (usuario) => {
    if (!canEdit(usuario)) {
      showAlert('error', 'Sem permissão para editar este usuário');
      return;
    }
    setFormData({
      nome: usuario.nome,
      email: usuario.email,
      senha: '',
      role: usuario.role,
    });
    setEditingUser(usuario);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        nome: formData.nome.trim(),
        email: formData.email.trim(),
      };

      if (formData.senha.trim()) {
        payload.senha = formData.senha;
      }

      if (isAdmin && formData.role) {
        payload.role = formData.role;
      }

      if (editingUser) {
        const updated = await usuariosService.update(editingUser.id, payload);
        if (editingUser.id === user?.id) {
          updateUser(updated);
        }
        showAlert('success', 'Usuário atualizado.');
      } else {
        if (!formData.senha.trim()) {
          showAlert('error', 'Senha obrigatória para novo usuário');
          setSubmitting(false);
          return;
        }
        payload.senha = formData.senha;
        await usuariosService.create(payload);
        showAlert('success', 'Usuário criado.');
      }

      closeModal();
      loadUsuarios();
    } catch (err) {
      showAlert('error', err instanceof ApiError ? err.message : 'Erro ao salvar');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (usuario) => {
    if (!canDelete()) {
      showAlert('error', 'Apenas admin pode excluir');
      return;
    }
    if (usuario.id === user?.id) {
      showAlert('error', 'Não pode excluir sua própria conta');
      return;
    }
    if (!window.confirm(`Excluir "${usuario.nome}"?`)) return;

    try {
      await usuariosService.remove(usuario.id);
      showAlert('success', 'Usuário excluído.');
      loadUsuarios();
    } catch (err) {
      showAlert('error', err instanceof ApiError ? err.message : 'Erro ao excluir');
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-lg font-semibold">Usuários</h1>
        <button type="button" onClick={openCreate} className="btn btn-primary">
          Novo
        </button>
      </div>

      {!isAdmin && (
        <p className="mb-4 text-sm text-gray-600">Você só pode editar o seu perfil.</p>
      )}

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
                <th className="px-3 py-2 font-medium">Nome</th>
                <th className="px-3 py-2 font-medium">E-mail</th>
                <th className="px-3 py-2 font-medium">Perfil</th>
                <th className="px-3 py-2 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-3 py-6 text-center text-gray-500">
                    Nenhum usuário.
                  </td>
                </tr>
              ) : (
                usuarios.map((usuario) => (
                  <tr key={usuario.id} className="border-t border-gray-200">
                    <td className="px-3 py-2">
                      {usuario.nome}
                      {usuario.id === user?.id && ' (você)'}
                    </td>
                    <td className="px-3 py-2">{usuario.email}</td>
                    <td className="px-3 py-2">{usuario.role === 'admin' ? 'Admin' : 'Usuário'}</td>
                    <td className="px-3 py-2">
                      {canEdit(usuario) && (
                        <button type="button" onClick={() => openEdit(usuario)} className="btn mr-2">
                          Editar
                        </button>
                      )}
                      {canDelete() && usuario.id !== user?.id && (
                        <button type="button" onClick={() => handleDelete(usuario)} className="btn btn-danger">
                          Excluir
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modalOpen} title={editingUser ? 'Editar usuário' : 'Novo usuário'} onClose={closeModal}>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="nome" className="mb-1 block text-sm">
              Nome *
            </label>
            <input
              id="nome"
              required
              minLength={2}
              className="input-field"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm">
              E-mail *
            </label>
            <input
              id="email"
              type="email"
              required
              className="input-field"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="senha" className="mb-1 block text-sm">
              Senha {!editingUser && '*'}
            </label>
            <input
              id="senha"
              type="password"
              minLength={6}
              className="input-field"
              value={formData.senha}
              onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
              placeholder={editingUser ? 'Deixe em branco para manter' : ''}
            />
          </div>

          {isAdmin && (
            <div>
              <label htmlFor="role" className="mb-1 block text-sm">
                Perfil
              </label>
              <select
                id="role"
                className="input-field"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="user">Usuário</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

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
