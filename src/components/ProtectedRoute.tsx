import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function PrivateRoute({ children }: { children: React.ReactNode }) {
    const { loggedIn } = useAuth();
    if (!loggedIn) return <Navigate to="/login" />;
    return <>{children}</>;
}
