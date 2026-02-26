import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
} from 'recharts';
import { Box } from '../components/ui/Card';
import { Loader } from '../components/ui/Spinner';
import { useLoadData } from '../hooks/useFetch';
import { fetchStats } from '../services/api';
import type { Stats } from '../types';

function rub(n: number) {
    return n.toLocaleString('ru-RU') + ' ₽';
}

export function DashboardPage() {
    const { data, loading, error } = useLoadData<Stats>(() => fetchStats());

    if (loading) return <Loader big />;

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500 text-lg">Ошибка загрузки данных</p>
                <p className="text-gray-400 text-sm mt-1">{error}</p>
            </div>
        );
    }

    if (!data) return null;

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Главная</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Box>
                    <p className="text-sm text-gray-500">Всего заказов</p>
                    <p className="text-2xl font-bold mt-1">{data.totalOrders}</p>
                </Box>
                <Box>
                    <p className="text-sm text-gray-500">Выручка</p>
                    <p className="text-2xl font-bold mt-1 text-green-600">{rub(data.revenue)}</p>
                </Box>
                <Box>
                    <p className="text-sm text-gray-500">Активных клиентов</p>
                    <p className="text-2xl font-bold mt-1">{data.activeClients}</p>
                </Box>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Box>
                    <h3 className="font-semibold mb-3">Заказы по месяцам</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={data.monthlyOrders}>
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Line type="monotone" dataKey="orders" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </Box>
                <Box>
                    <h3 className="font-semibold mb-3">Выручка по месяцам</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={data.monthlyOrders}>
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} tickFormatter={v => (v / 1000) + 'к'} />
                            <Tooltip formatter={(v: number) => rub(v)} />
                            <Bar dataKey="revenue" fill="#22c55e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Box>
            </div>
        </div>
    );
}
