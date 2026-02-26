import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Btn } from '../components/ui/Button';
import { TextField } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { loginUser } from '../services/api';

export function LoginPage() {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const [emailErr, setEmailErr] = useState('');
    const [passErr, setPassErr] = useState('');
    const [commonErr, setCommonErr] = useState('');
    const [busy, setBusy] = useState(false);

    const { signIn } = useAuth();
    const nav = useNavigate();

    function check() {
        let ok = true;
        setEmailErr('');
        setPassErr('');

        if (!email) {
            setEmailErr('Введите email');
            ok = false;
        } else if (!email.includes('@')) {
            setEmailErr('Неверный формат');
            ok = false;
        }

        if (!pass) {
            setPassErr('Введите пароль');
            ok = false;
        } else if (pass.length < 6) {
            setPassErr('Минимум 6 символов');
            ok = false;
        }

        return ok;
    }

    async function submit(e: FormEvent) {
        e.preventDefault();
        setCommonErr('');
        if (!check()) return;

        setBusy(true);
        try {
            const user = await loginUser(email, pass);
            if (user) {
                signIn(String(user.id) + '_' + Date.now(), { id: user.id, email: user.email, name: user.name });
                nav('/');
            } else {
                setCommonErr('Неверный email или пароль');
            }
        } catch {
            setCommonErr('Сервер недоступен');
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow p-8 w-full max-w-sm">
                <h1 className="text-xl font-bold text-center mb-1">Вход в систему</h1>
                <p className="text-sm text-gray-400 text-center mb-6">Управление заказами</p>

                {commonErr && (
                    <div className="bg-red-50 text-red-600 text-sm p-3 rounded mb-4">{commonErr}</div>
                )}

                <form onSubmit={submit}>
                    <TextField
                        label="Email"
                        type="email"
                        placeholder="example@mail.ru"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        error={emailErr}
                    />
                    <TextField
                        label="Пароль"
                        type="password"
                        placeholder="Ваш пароль"
                        value={pass}
                        onChange={e => setPass(e.target.value)}
                        error={passErr}
                    />
                    <Btn type="submit" loading={busy} className="w-full mt-2">
                        Войти
                    </Btn>
                </form>

                <div className="mt-5 text-xs text-gray-400 text-center">
                    Тестовый вход: test@mail.ru / qwerty123
                </div>
            </div>
        </div>
    );
}
