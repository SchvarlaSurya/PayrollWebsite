import type { ReactNode } from 'react';

interface Column<T> {
    key: string;
    header: string;
    render?: (item: T) => ReactNode;
    className?: string;
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    keyField: keyof T;
    emptyMessage?: string;
    onRowClick?: (item: T) => void;
    className?: string;
}

export function DataTable<T>({
    columns,
    data,
    keyField,
    emptyMessage = 'Tidak ada data',
    onRowClick,
    className = '',
}: DataTableProps<T>) {
    return (
        <div className={`bg-card rounded-lg border shadow-sm ${className}`}>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted/50 border-b">
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={`px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider ${col.className || ''}`}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12 text-center text-muted-foreground">
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((item) => (
                                <tr
                                    key={String(item[keyField])}
                                    className={`hover:bg-muted/30 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
                                    onClick={() => onRowClick?.(item)}
                                >
                                    {columns.map((col) => (
                                        <td key={col.key} className={`px-4 py-3 text-sm ${col.className || ''}`}>
                                            {col.render
                                                ? col.render(item)
                                                : String((item as Record<string, unknown>)[col.key] ?? '')}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// Stat card component for dashboard
interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    trend?: {
        value: number;
        label: string;
    };
    className?: string;
    valueColor?: string;
}

export function StatCard({ title, value, icon, trend, className = '', valueColor = 'text-foreground' }: StatCardProps) {
    return (
        <div className={`bg-card rounded-lg border shadow-sm p-5 ${className}`}>
            <div className="flex items-start justify-between">
                <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{title}</p>
                    <p className={`text-2xl font-bold ${valueColor}`}>{value}</p>
                    {trend && (
                        <p className={`text-xs ${trend.value >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                            {trend.value >= 0 ? '+' : ''}{trend.value}% {trend.label}
                        </p>
                    )}
                </div>
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    {icon}
                </div>
            </div>
        </div>
    );
}