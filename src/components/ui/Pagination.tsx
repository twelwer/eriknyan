interface Props {
    page: number;
    total: number;
    onChange: (p: number) => void;
}

export function Pages({ page, total, onChange }: Props) {
    if (total <= 1) return null;

    const items = [];
    for (let i = 1; i <= total; i++) items.push(i);

    return (
        <div className="flex items-center gap-1 justify-center mt-4">
            <button
                onClick={() => onChange(page - 1)}
                disabled={page <= 1}
                className="px-3 py-1 text-sm border rounded disabled:opacity-30 hover:bg-gray-100"
            >
                &laquo;
            </button>
            {items.map(i => (
                <button
                    key={i}
                    onClick={() => onChange(i)}
                    className={`px-3 py-1 text-sm border rounded ${i === page ? 'bg-green-600 text-white border-green-600' : 'hover:bg-gray-100'}`}
                >
                    {i}
                </button>
            ))}
            <button
                onClick={() => onChange(page + 1)}
                disabled={page >= total}
                className="px-3 py-1 text-sm border rounded disabled:opacity-30 hover:bg-gray-100"
            >
                &raquo;
            </button>
        </div>
    );
}
