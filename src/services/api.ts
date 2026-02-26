import type { Order, Stats, User } from '../types';

const BASE = '/api';

async function get<T>(path: string): Promise<T> {
    const res = await fetch(BASE + path);
    if (!res.ok) throw new Error('Ошибка при загрузке данных');
    return res.json();
}

async function patch<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(BASE + path, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Ошибка при сохранении');
    return res.json();
}

export async function loginUser(email: string, password: string): Promise<User | null> {
    const users = await get<User[]>(`/users?email=${email}`);
    return users.find(u => u.password === password) || null;
}

export async function fetchOrders(): Promise<Order[]> {
    return get<Order[]>('/orders');
}

export async function fetchOrder(id: number): Promise<Order> {
    return get<Order>(`/orders/${id}`);
}

export async function saveOrder(id: number, data: Partial<Order>): Promise<Order> {
    return patch<Order>(`/orders/${id}`, data);
}

export async function fetchStats(): Promise<Stats> {
    return get<Stats>('/stats');
}
