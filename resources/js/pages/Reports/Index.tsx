import { Head, router } from '@inertiajs/react';
import { type Payroll, type Department, type ReportSummary } from '@/types';
import { formatRupiah, monthName, months } from '@/utils/format';
import { Printer, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/badge-status';

interface ReportsIndexProps {
    payrolls: Payroll[];
    departments: Department[];
    summary: ReportSummary;
    filters: { month?: string; year?: string; department_id?: string };
}

export default function ReportsIndex({ payrolls, departments, summary, filters }: ReportsIndexProps) {
    const currentYear = new Date().getFullYear();

    const handleFilter = (key: string, value: string) => {
        const params = { ...filters };
        if (value) {
            (params as Record<string, string>)[key] = value;
        } else {
            delete (params as Record<string, string>)[key];
        }
        router.get('/reports', params, { preserveState: true });
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <>
            <Head title="Laporan" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Laporan Penggajian</h1>
                        <p className="text-sm text-muted-foreground mt-1">Ringkasan data penggajian</p>
                    </div>
                    <Button variant="outline" onClick={handlePrint} className="no-print">
                        <Printer className="h-4 w-4 mr-2" />
                        Print
                    </Button>
                </div>

                {/* Filters Card */}
                <div className="bg-card rounded-lg border shadow-sm p-4">
                    <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2">
                            <Filter className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium text-foreground">Filter:</span>
                        </div>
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
                            {[currentYear - 2, currentYear - 1, currentYear, currentYear + 1].map((year) => (
                                <option key={year} value={year.toString()}>
                                    {year}
                                </option>
                            ))}
                        </select>
                        <select
                            onChange={(e) => handleFilter('department_id', e.target.value)}
                            value={filters.department_id || ''}
                            className="h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Divisi</option>
                            {departments.map((dept) => (
                                <option key={dept.id} value={dept.id}>
                                    {dept.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-card rounded-lg border shadow-sm p-5">
                        <p className="text-sm text-muted-foreground">Total Payroll</p>
                        <p className="text-2xl font-bold text-foreground mt-1">{payrolls.length}</p>
                    </div>
                    <div className="bg-card rounded-lg border shadow-sm p-5">
                        <p className="text-sm text-muted-foreground">Total Gaji Pokok</p>
                        <p className="text-2xl font-bold text-primary mt-1">{formatRupiah(summary.total_basic)}</p>
                    </div>
                    <div className="bg-card rounded-lg border shadow-sm p-5">
                        <p className="text-sm text-muted-foreground">Total Tunjangan</p>
                        <p className="text-2xl font-bold text-emerald-600 mt-1">{formatRupiah(summary.total_allowance)}</p>
                    </div>
                    <div className="bg-card rounded-lg border shadow-sm p-5">
                        <p className="text-sm text-muted-foreground">Total Gaji Bersih</p>
                        <p className="text-2xl font-bold text-primary mt-1">{formatRupiah(summary.total_net)}</p>
                    </div>
                </div>

                {/* Additional Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-card rounded-lg border shadow-sm p-5">
                        <p className="text-sm text-muted-foreground">Total Potongan</p>
                        <p className="text-2xl font-bold text-destructive mt-1">{formatRupiah(summary.total_deduction)}</p>
                    </div>
                    <div className="bg-card rounded-lg border shadow-sm p-5 md:col-span-2">
                        <p className="text-sm text-muted-foreground">Total Pendapatan (Gaji Pokok + Tunjangan)</p>
                        <p className="text-2xl font-bold text-primary mt-1">
                            {formatRupiah(summary.total_basic + summary.total_allowance)}
                        </p>
                    </div>
                </div>

                {/* Data Table Card */}
                <div className="bg-card rounded-lg border shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        No
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Karyawan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Divisi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Jabatan
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Gaji Pokok
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Tunjangan
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Potongan
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Gaji Bersih
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {payrolls.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                                            Tidak ada data payroll untuk filter yang dipilih
                                        </td>
                                    </tr>
                                ) : (
                                    payrolls.map((payroll, index) => (
                                        <tr key={payroll.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-foreground">
                                                    {payroll.employee?.name || 'N/A'}
                                                </div>
                                                <div className="text-xs text-muted-foreground font-mono">
                                                    {payroll.employee?.employee_code}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {payroll.employee?.position?.department?.name || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {payroll.employee?.position?.name || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right text-muted-foreground">
                                                {formatRupiah(payroll.basic_salary)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right text-emerald-600 font-medium">
                                                +{formatRupiah(payroll.total_allowance)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right text-destructive font-medium">
                                                -{formatRupiah(payroll.total_deduction)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right font-semibold text-primary">
                                                {formatRupiah(payroll.net_salary)}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                            <tfoot className="bg-muted/50 font-semibold">
                                <tr>
                                    <td colSpan={4} className="px-6 py-3 text-sm text-foreground">
                                        TOTAL
                                    </td>
                                    <td className="px-6 py-3 text-sm text-right text-foreground">
                                        {formatRupiah(summary.total_basic)}
                                    </td>
                                    <td className="px-6 py-3 text-sm text-right text-emerald-700">
                                        +{formatRupiah(summary.total_allowance)}
                                    </td>
                                    <td className="px-6 py-3 text-sm text-right text-red-700">
                                        -{formatRupiah(summary.total_deduction)}
                                    </td>
                                    <td className="px-6 py-3 text-sm text-right text-primary">
                                        {formatRupiah(summary.total_net)}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>

            <style>{`
                @media print {
                    .no-print {
                        display: none !important;
                    }
                }
            `}</style>
        </>
    );
}