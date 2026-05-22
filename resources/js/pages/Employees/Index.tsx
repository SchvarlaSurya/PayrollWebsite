import { Head, Link, router } from '@inertiajs/react';
import { type PaginatedData, type Employee, type Department } from '@/types';
import { usePaginatedData } from '@/hooks/use-pagination';
import { formatDate } from '@/utils/format';
import { Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge-status';
import { Input } from '@/components/ui/input';

interface EmployeesIndexProps {
    employees?: PaginatedData<Employee>;
    departments: Department[];
    filters: { status?: string; department_id?: string };
}

export default function EmployeesIndex({ employees, departments, filters }: EmployeesIndexProps) {
    const safeEmployees = usePaginatedData<Employee>(employees);

    const handleFilter = (key: string, value: string) => {
        const params = { ...filters };
        if (value) {
            params[key as keyof typeof filters] = value;
        } else {
            delete params[key as keyof typeof filters];
        }
        router.get('/employees', params, { preserveState: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus karyawan ini?')) {
            router.delete(route('employees.destroy', id));
        }
    };

    return (
        <>
            <Head title="Karyawan" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Karyawan</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Kelola data karyawan perusahaan
                        </p>
                    </div>
                    <Link href="/employees/create">
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Karyawan
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        <select
                            onChange={(e) => handleFilter('status', e.target.value)}
                            value={filters.status || ''}
                            className="h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="inactive">Nonaktif</option>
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

                {/* Table */}
                <div className="bg-card rounded-lg border shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Kode
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Nama
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Jabatan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Divisi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Tgl Bergabung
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
                                {safeEmployees.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                                            Belum ada data karyawan
                                        </td>
                                    </tr>
                                ) : (
                                    safeEmployees.data.map((employee) => (
                                        <tr key={employee.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 text-sm font-mono text-muted-foreground">
                                                {employee.employee_code}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-foreground">{employee.name}</div>
                                                <div className="text-xs text-muted-foreground">{employee.email}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {employee.position?.name || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {employee.position?.department?.name || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {formatDate(employee.join_date)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={employee.status} />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={route('employees.edit', employee.id)}
                                                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(employee.id)}
                                                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Info */}
                    {safeEmployees.meta.last_page > 1 && safeEmployees.links.length > 0 && (
                        <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {safeEmployees.meta.current_page} dari {safeEmployees.meta.last_page} halaman
                            </div>
                            <div className="flex items-center gap-2">
                                {safeEmployees.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                            link.active
                                                ? 'bg-primary text-primary-foreground'
                                                : link.url
                                                ? 'text-foreground hover:bg-muted'
                                                : 'text-muted-foreground cursor-not-allowed pointer-events-none'
                                        }`}
                                    >
                                        <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}