import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { StatusLabel } from '../components/ui/Badge';
import { Btn } from '../components/ui/Button';
import { Box } from '../components/ui/Card';
import { TextField } from '../components/ui/Input';
import { Dropdown } from '../components/ui/Select';
import { Loader } from '../components/ui/Spinner';
import { useLoadData } from '../hooks/useFetch';
import { fetchOrder, saveOrder } from '../services/api';
import type { Order } from '../types';

function rub(n: number) {
    return n.toLocaleString('ru-RU') + ' ₽';
}

const statuses = [
    { value: 'Новый', label: 'Новый' },
    { value: 'В работе', label: 'В работе' },
    { value: 'Завершён', label: 'Завершён' },
];

export function OrderDetailPage() {
    const { id } = useParams();
    const nav = useNavigate();

    const { data: order, loading, error } = useLoadData<Order>(
        () => fetchOrder(Number(id)),
        [id]
    );

    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState<Partial<Order>>({});
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');

    function openEdit() {
        if (!order) return;
        setForm({
            customer: order.customer,
            email: order.email,
            product: order.product,
            amount: order.amount,
            status: order.status,
        });
        setEditing(true);
        setMsg('');
    }

    async function handleSave(e: FormEvent) {
        e.preventDefault();
        setSaving(true);
        setMsg('');
        try {
            await saveOrder(Number(id), form);
            setMsg('Сохранено!');
            setEditing(false);
            setTimeout(() => window.location.reload(), 500);
        } catch {
            setMsg('Ошибка сохранения');
        } finally {
            setSaving(false);
        }
    }

    if (loading) return <Loader big />;

    if (error || !order) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500">Заказ не найден</p>
                <Btn variant="secondary" onClick={() => nav('/orders')} className="mt-3">
                    Назад
                </Btn>
            </div>
        );
    }

    return (
        <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
                <button onClick={() => nav('/orders')} className="text-gray-400 hover:text-gray-600">
                    ← Назад
                </button>
                <h1 className="text-xl font-bold">Заказ №{order.id}</h1>
            </div>

            {msg && (
                <div className={`text-sm p-3 rounded mb-4 ${msg.includes('Ошибка') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                    {msg}
                </div>
            )}

            <Box>
                {editing ? (
                    <form onSubmit={handleSave} className="space-y-3">
                        <h3 className="font-semibold mb-2">Редактирование</h3>
                        <TextField
                            label="Клиент"
                            value={form.customer || ''}
                            onChange={e => setForm({ ...form, customer: e.target.value })}
                        />
                        <TextField
                            label="Email"
                            value={form.email || ''}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                        />
                        <TextField
                            label="Товар"
                            value={form.product || ''}
                            onChange={e => setForm({ ...form, product: e.target.value })}
                        />
                        <TextField
                            label="Сумма"
                            type="number"
                            value={String(form.amount || '')}
                            onChange={e => setForm({ ...form, amount: Number(e.target.value) })}
                        />
                        <Dropdown
                            label="Статус"
                            options={statuses}
                            value={form.status || ''}
                            onChange={e => setForm({ ...form, status: e.target.value })}
                        />
                        <div className="flex gap-2 pt-2">
                            <Btn type="submit" loading={saving}>Сохранить</Btn>
                            <Btn variant="secondary" type="button" onClick={() => setEditing(false)}>Отмена</Btn>
                        </div>
                    </form>
                ) : (
                    <div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-gray-400">Клиент</p>
                                <p className="font-medium">{order.customer}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Email</p>
                                <p>{order.email}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Товар</p>
                                <p>{order.product}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Сумма</p>
                                <p className="font-bold text-green-600">{rub(order.amount)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Дата</p>
                                <p>{order.date}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Статус</p>
                                <StatusLabel status={order.status} />
                            </div>
                        </div>
                        <Btn onClick={openEdit} className="mt-4">Редактировать</Btn>
                    </div>
                )}
            </Box>
        </div>
    );
}
