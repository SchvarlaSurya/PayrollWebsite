import { Head, Link, router } from '@inertiajs/react';
import { type PaginatedData, type Position, type Department } from '@/types';
import { usePaginatedData } from '@/hooks/use-pagination';
import { formatRupiah } from '@/utils/format';
import { Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PositionsIndexProps {
    positions?: PaginatedData<Position>;
    departments: Department[];
}

export default function PositionsIndex({ positions, departments }: PositionsIndexProps) {
    const safePositions = usePaginatedData<Position>(positions);

    const handleFilter = (departmentId: string) => {
        router.get('/positions', { department_id: departmentId || null }, { preserveState: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus jabatan ini?')) {
            router.delete(route('positions.destroy', id));
        }
    };

    return (
        <>
            <Head title="Jabatan" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Jabatan</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Kelola jabatan dan posisi kerja
                        </p>
                    </div>
                    <Link href="/positions/create">
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Jabatan
                        </Button>
                    </Link>
                </div>

                {/* Filter */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        <select
                            onChange={(e) => handleFilter(e.target.value)}
                            className="h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                            defaultValue=""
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
                                        Nama Jabatan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Divisi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Gaji Pokok
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Jumlah Karyawan
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {safePositions.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                                            Belum ada data jabatan
                                        </td>
                                    </tr>
                                ) : (
                                    safePositions.data.map((position) => (
                                        <tr key={position.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-foreground">
                                                {position.name}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {position.department?.name || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold text-primary">
                                                {formatRupiah(position.base_salary)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {position.employees_count || 0}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={route('positions.edit', position.id)}
                                                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(position.id)}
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

                    {/* Pagination */}
                    {safePositions.meta.last_page > 1 && safePositions.links.length > 0 && (
                        <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {safePositions.meta.current_page} dari {safePositions.meta.last_page} halaman
                            </div>
                            <div className="flex items-center gap-2">
                                {safePositions.links.map((link, index) => (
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