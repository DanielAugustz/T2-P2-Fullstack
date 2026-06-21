import { createContext, useContext, useState, useCallback } from 'react';
import { login as loginApi, register as registerApi } from '../services/auth';
import { ApiError } from '../services/api';

const AuthContext = createContext(null);

const STORAGE_TOKEN = 'token';
const STORAGE_USER = 'usuario';

function loadStoredAuth() {
  try {
    const token = localStorage.getItem(STORAGE_TOKEN);
    const userJson = localStorage.getItem(STORAGE_USER);
    if (token && userJson) {
      return { token, user: JSON.parse(userJson) };
    }
  } catch {
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_USER);
  }
  return { token: null, user: null };
}

export function AuthProvider({ children }) {
  const stored = loadStoredAuth();
  const [token, setToken] = useState(stored.token);
  const [user, setUser] = useState(stored.user);

  const persistAuth = useCallback((newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem(STORAGE_TOKEN, newToken);
    localStorage.setItem(STORAGE_USER, JSON.stringify(newUser));
  }, []);

  const clearAuth = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_USER);
  }, []);

  const login = async (email, senha) => {
    const data = await loginApi(email, senha);
    persistAuth(data.token, data.usuario);
    return data;
  };

  const register = async (nome, email, senha) => {
    const data = await registerApi(nome, email, senha);
    persistAuth(data.token, data.usuario);
    return data;
  };

  const logout = () => clearAuth();

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem(STORAGE_USER, JSON.stringify(updatedUser));
  };

  const value = {
    token,
    user,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}

export { ApiError };
