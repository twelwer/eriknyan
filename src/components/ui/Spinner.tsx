export function Loader({ big = false }: { big?: boolean }) {
    return (
        <div className="flex justify-center py-8">
            <div className={`border-4 border-gray-200 border-t-green-500 rounded-full animate-spin ${big ? 'w-10 h-10' : 'w-6 h-6'}`} />
        </div>
    );
}
