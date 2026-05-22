import { Head, Link } from '@inertiajs/react';
import { formatRupiah, monthName } from '@/utils/format';
import { type Payroll, type DashboardStats } from '@/types';
import {
    Users,
    FileText,
    Coins,
    CheckCircle,
    Clock,
    ArrowRight,
} from 'lucide-react';
import { StatCard } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/badge-status';
import { Button } from '@/components/ui/button';

interface DashboardProps {
    stats: DashboardStats;
    recentPayrolls: Payroll[];
}

export default function Dashboard({ stats, recentPayrolls }: DashboardProps) {
    const now = new Date();

    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            {monthName(now.getMonth() + 1)} {now.getFullYear()}
                        </p>
                    </div>
                    <Link href="/payrolls/create">
                        <Button size="sm">
                            <Coins className="h-4 w-4 mr-2" />
                            Buat Payroll
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    <StatCard
                        title="Total Karyawan"
                        value={stats.totalEmployees}
                        icon={<Users className="h-5 w-5" />}
                        valueColor="text-foreground"
                    />
                    <StatCard
                        title="Payroll Bulan Ini"
                        value={stats.totalPayrollsThisMonth}
                        icon={<FileText className="h-5 w-5" />}
                        valueColor="text-foreground"
                    />
                    <StatCard
                        title="Total Pengeluaran"
                        value={formatRupiah(stats.totalSalaryThisMonth)}
                        icon={<Coins className="h-5 w-5" />}
                        valueColor="text-primary"
                    />
                    <StatCard
                        title="Sudah Dibayar"
                        value={stats.paidCount}
                        icon={<CheckCircle className="h-5 w-5" />}
                        valueColor="text-emerald-600"
                    />
                    <StatCard
                        title="Draft"
                        value={stats.draftCount}
                        icon={<Clock className="h-5 w-5" />}
                        valueColor="text-amber-600"
                    />
                </div>

                {/* Recent Payrolls */}
                <div className="bg-card rounded-lg border shadow-sm">
                    <div className="px-6 py-4 border-b flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-foreground">5 Payroll Terbaru</h2>
                        <Link href="/payrolls" className="text-sm text-primary hover:underline flex items-center gap-1">
                            Lihat semua
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Karyawan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Periode
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Gaji Bersih
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {recentPayrolls.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                                            Belum ada data payroll
                                        </td>
                                    </tr>
                                ) : (
                                    recentPayrolls.map((payroll) => (
                                        <tr key={payroll.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-foreground">
                                                    {payroll.employee?.name || 'N/A'}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {payroll.employee?.position?.name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {monthName(payroll.month)} {payroll.year}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold text-primary">
                                                {formatRupiah(payroll.net_salary)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={payroll.status ?? 'draft'} />
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}