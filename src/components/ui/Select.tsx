interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: { value: string; label: string }[];
}

export function Dropdown({ label, options, className = '', ...rest }: Props) {
    return (
        <div>
            {label && <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>}
            <select
                className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-500 bg-white ${className}`}
                {...rest}
            >
                {options.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
        </div>
    );
}
