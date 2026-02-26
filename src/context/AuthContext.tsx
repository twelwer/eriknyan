import { createContext, useState, type ReactNode } from 'react';
import type { User } from '../types';

type UserInfo = Omit<User, 'password'>;

interface AuthCtx {
    user: UserInfo | null;
    token: string | null;
    loggedIn: boolean;
    signIn: (tok: string, u: UserInfo) => void;
    signOut: () => void;
}

export const AuthCtx = createContext<AuthCtx>({
    user: null,
    token: null,
    loggedIn: false,
    signIn: () => { },
    signOut: () => { },
});

export function AuthWrapper({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [user, setUser] = useState<UserInfo | null>(() => {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    });

    const loggedIn = token !== null;

    function signIn(tok: string, u: UserInfo) {
        setToken(tok);
        setUser(u);
        localStorage.setItem('token', tok);
        localStorage.setItem('user', JSON.stringify(u));
    }

    function signOut() {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

    return (
        <AuthCtx.Provider value={{ user, token, loggedIn, signIn, signOut }}>
            {children}
        </AuthCtx.Provider>
    );
}
