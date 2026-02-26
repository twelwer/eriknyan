import { useMemo, useState } from 'react';
import type { Order } from '../types';
import { useDebounce } from './useDebounce';

const PER_PAGE = 8;

export function useOrderFilters(orders: Order[] | null) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('Все');
    const [page, setPage] = useState(1);

    const debouncedSearch = useDebounce(search);

    const filtered = useMemo(() => {
        if (!orders) return [];
        return orders.filter(o => {
            if (filter !== 'Все' && o.status !== filter) return false;
            if (debouncedSearch && !o.customer.toLowerCase().includes(debouncedSearch.toLowerCase())) return false;
            return true;
        });
    }, [orders, filter, debouncedSearch]);

    const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    const safePage = Math.min(page, pages);

    const visible = useMemo(() => {
        const start = (safePage - 1) * PER_PAGE;
        return filtered.slice(start, start + PER_PAGE);
    }, [filtered, safePage]);

    return {
        visible,
        filtered,
        search,
        setSearch: (v: string) => { setSearch(v); setPage(1); },
        filter,
        setFilter: (v: string) => { setFilter(v); setPage(1); },
        page: safePage,
        setPage,
        pages,
    };
}
