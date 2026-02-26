import { useEffect, useState } from 'react';

export function useLoadData<T>(loader: () => Promise<T>, deps: unknown[] = []) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let ignore = false;
        setLoading(true);
        setError('');
        loader()
            .then(res => { if (!ignore) setData(res); })
            .catch(err => { if (!ignore) setError(err.message || 'Ошибка'); })
            .finally(() => { if (!ignore) setLoading(false); });
        return () => { ignore = true; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    return { data, loading, error };
}
