interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export function TextField({ label, error, className = '', ...rest }: Props) {
    return (
        <div className="mb-3">
            {label && <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>}
            <input
                className={`w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 ${error ? 'border-red-400' : 'border-gray-300'} ${className}`}
                {...rest}
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
}
