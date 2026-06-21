import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/carros', label: 'Carros' },
  { to: '/motos', label: 'Motos' },
  { to: '/marcas-roupa', label: 'Marcas' },
  { to: '/usuarios', label: 'Usuários' },
];

export default function Layout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    isActive ? 'font-medium text-blue-600' : 'text-gray-600 hover:text-gray-900';

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="border-b border-gray-300 bg-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <span className="font-semibold">P2 Fabricio</span>

          <nav className="flex flex-wrap gap-3 text-sm">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto text-sm">
            <button type="button" onClick={handleLogout} className="btn">
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
