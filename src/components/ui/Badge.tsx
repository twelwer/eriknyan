const colors: Record<string, string> = {
    'Новый': 'bg-blue-100 text-blue-700',
    'В работе': 'bg-yellow-100 text-yellow-700',
    'Завершён': 'bg-green-100 text-green-700',
};

export function StatusLabel({ status }: { status: string }) {
    return (
        <span className={`text-xs font-medium px-2 py-1 rounded ${colors[status] || 'bg-gray-100 text-gray-600'}`}>
            {status}
        </span>
    );
}
