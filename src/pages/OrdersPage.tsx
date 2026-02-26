import { useNavigate } from 'react-router-dom';
import { StatusLabel } from '../components/ui/Badge';
import { Box } from '../components/ui/Card';
import { TextField } from '../components/ui/Input';
import { Pages } from '../components/ui/Pagination';
import { Dropdown } from '../components/ui/Select';
import { Loader } from '../components/ui/Spinner';
import { useLoadData } from '../hooks/useFetch';
import { useOrderFilters } from '../hooks/useOrders';
import { fetchOrders } from '../services/api';
import type { Order } from '../types';

function rub(n: number) {
    return n.toLocaleString('ru-RU') + ' ₽';
}

const statuses = [
    { value: 'Все', label: 'Все' },
    { value: 'Новый', label: 'Новый' },
    { value: 'В работе', label: 'В работе' },
    { value: 'Завершён', label: 'Завершён' },
];

export function OrdersPage() {
    const nav = useNavigate();
    const { data, loading, error } = useLoadData<Order[]>(() => fetchOrders());

    const {
        visible,
        search,
        setSearch,
        filter,
        setFilter,
        page,
        setPage,
        pages,
        filtered,
    } = useOrderFilters(data);

    if (loading) return <Loader big />;

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500">Не удалось загрузить заказы</p>
                <p className="text-gray-400 text-sm mt-1">{error}</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Заказы</h1>

            <Box className="mb-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                        <TextField
                            placeholder="Поиск по клиенту..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="w-full sm:w-40">
                        <Dropdown
                            options={statuses}
                            value={filter}
                            onChange={e => setFilter(e.target.value)}
                        />
                    </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">Найдено: {filtered.length}</p>
            </Box>

            <Box className="p-0 overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 text-left">
                        <tr>
                            <th className="px-4 py-3">№</th>
                            <th className="px-4 py-3">Клиент</th>
                            <th className="px-4 py-3">Товар</th>
                            <th className="px-4 py-3">Сумма</th>
                            <th className="px-4 py-3">Статус</th>
                            <th className="px-4 py-3">Дата</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visible.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-8 text-gray-400">
                                    Ничего не найдено
                                </td>
                            </tr>
                        ) : (
                            visible.map(o => (
                                <tr
                                    key={o.id}
                                    onClick={() => nav(`/orders/${o.id}`)}
                                    className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer"
                                >
                                    <td className="px-4 py-3 font-medium">{o.id}</td>
                                    <td className="px-4 py-3">{o.customer}</td>
                                    <td className="px-4 py-3 text-gray-500">{o.product}</td>
                                    <td className="px-4 py-3 font-medium">{rub(o.amount)}</td>
                                    <td className="px-4 py-3"><StatusLabel status={o.status} /></td>
                                    <td className="px-4 py-3 text-gray-400">{o.date}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
                <div className="p-3">
                    <Pages page={page} total={pages} onChange={setPage} />
                </div>
            </Box>
        </div>
    );
}
