import { Head, Link, router } from '@inertiajs/react';
import { type PaginatedData, type Payroll } from '@/types';
import { usePaginatedData } from '@/hooks/use-pagination';
import { formatRupiah, monthName, months } from '@/utils/format';
import { Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge-status';

interface PayrollsIndexProps {
    payrolls?: PaginatedData<Payroll>;
    filters: { month?: string; year?: string; status?: string };
}

export default function PayrollsIndex({ payrolls, filters }: PayrollsIndexProps) {
    const safePayrolls = usePaginatedData<Payroll>(payrolls);

    const currentYear = new Date().getFullYear();

    const handleFilter = (key: string, value: string) => {
        const params = { ...filters };
        if (value) {
            (params as Record<string, string>)[key] = value;
        } else {
            delete (params as Record<string, string>)[key];
        }
        router.get('/payrolls', params, { preserveState: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus payroll ini?')) {
            router.delete(route('payrolls.destroy', id));
        }
    };

    return (
        <>
            <Head title="Penggajian" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Penggajian</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Kelola payroll dan penggajian karyawan
                        </p>
                    </div>
                    <Link href="/payrolls/create">
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Buat Payroll
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        <select
                            onChange={(e) => handleFilter('month', e.target.value)}
                            value={filters.month || ''}
                            className="h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Bulan</option>
                            {months.map((m) => (
                                <option key={m.value} value={m.value}>
                                    {m.label}
                                </option>
                            ))}
                        </select>
                        <select
                            onChange={(e) => handleFilter('year', e.target.value)}
                            value={filters.year || currentYear.toString()}
                            className="h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                            {[currentYear - 1, currentYear, currentYear + 1].map((year) => (
                                <option key={year} value={year.toString()}>
                                    {year}
                                </option>
                            ))}
                        </select>
                        <select
                            onChange={(e) => handleFilter('status', e.target.value)}
                            value={filters.status || ''}
                            className="h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Status</option>
                            <option value="draft">Draft</option>
                            <option value="paid">Lunas</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-card rounded-lg border shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Karyawan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Periode
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Gaji Pokok
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Tunjangan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Potongan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Gaji Bersih
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {safePayrolls.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                                            Belum ada data payroll
                                        </td>
                                    </tr>
                                ) : (
                                    safePayrolls.data.map((payroll) => (
                                        <tr key={payroll.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-foreground">
                                                    {payroll.employee?.name || 'N/A'}
                                                </div>
                                                <div className="text-xs text-muted-foreground font-mono">
                                                    {payroll.employee?.employee_code}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {monthName(payroll.month)} {payroll.year}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {formatRupiah(payroll.basic_salary)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-emerald-600 font-medium">
                                                +{formatRupiah(payroll.total_allowance)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-destructive font-medium">
                                                -{formatRupiah(payroll.total_deduction)}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold text-primary">
                                                {formatRupiah(payroll.net_salary)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={payroll.status ?? 'draft'} />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={route('payrolls.show', payroll.id)}
                                                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
                                                    >
                                                        Lihat
                                                    </Link>
                                                    {payroll.status === 'draft' && (
                                                        <>
                                                            <Link
                                                                href={route('payrolls.edit', payroll.id)}
                                                                className="rounded-lg px-3 py-1.5 text-sm font-medium text-amber-600 hover:bg-amber-50 transition-colors"
                                                            >
                                                                Edit
                                                            </Link>
                                                            <button
                                                                onClick={() => handleDelete(payroll.id)}
                                                                className="rounded-lg px-3 py-1.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                                                            >
                                                                Hapus
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {safePayrolls.meta.last_page > 1 && safePayrolls.links.length > 0 && (
                        <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {safePayrolls.meta.current_page} dari {safePayrolls.meta.last_page} halaman
                            </div>
                            <div className="flex items-center gap-2">
                                {safePayrolls.links.map((link, index) =>
                                    link.url ? (
                                        <Link
                                            key={index}
                                            href={link.url}
                                            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                                link.active
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'text-foreground hover:bg-muted'
                                            }`}
                                        >
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <span
                                            key={index}
                                            className="cursor-not-allowed rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground"
                                        >
                                            {link.label}
                                        </span>
                                    )
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}