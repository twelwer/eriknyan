interface Props {
    variant?: 'primary' | 'secondary' | 'danger';
    children: React.ReactNode;
    loading?: boolean;
    className?: string;
    [key: string]: unknown;
}

export function Btn({ variant = 'primary', children, loading, className = '', ...rest }: Props) {
    const colors: Record<string, string> = {
        primary: 'bg-green-600 text-white hover:bg-green-700',
        secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
        danger: 'bg-red-500 text-white hover:bg-red-600',
    };

    return (
        <button
            className={`px-4 py-2 rounded-lg font-medium text-sm disabled:opacity-50 transition-colors ${colors[variant]} ${className}`}
            disabled={loading}
            {...rest}
        >
            {loading ? 'Загрузка...' : children}
        </button>
    );
}
