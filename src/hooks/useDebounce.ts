import { useEffect, useState } from 'react';

export function useDebounce(val: string, ms = 400) {
    const [debounced, setDebounced] = useState(val);

    useEffect(() => {
        const t = setTimeout(() => setDebounced(val), ms);
        return () => clearTimeout(t);
    }, [val, ms]);

    return debounced;
}
