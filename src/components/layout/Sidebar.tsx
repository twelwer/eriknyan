import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export function Navbar() {
    const { user, signOut, loggedIn } = useAuth();
    const location = useLocation();

    if (!loggedIn) return null;

    const links = [
        { to: '/', text: 'Главная' },
        { to: '/orders', text: 'Заказы' },
    ];

    return (
        <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-6">
                <span className="text-lg font-bold text-green-700">📦 Заказы</span>
                <div className="flex gap-1">
                    {links.map(l => (
                        <Link
                            key={l.to}
                            to={l.to}
                            className={`px-3 py-1.5 rounded text-sm font-medium ${(l.to === '/' ? location.pathname === '/' : location.pathname.startsWith(l.to))
                                    ? 'bg-green-100 text-green-700'
                                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {l.text}
                        </Link>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">{user?.name}</span>
                <button
                    onClick={signOut}
                    className="text-sm text-red-500 hover:text-red-700"
                >
                    Выйти
                </button>
            </div>
        </nav>
    );
}
