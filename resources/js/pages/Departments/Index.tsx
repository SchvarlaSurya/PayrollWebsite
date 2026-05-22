import { Head, Link, router } from '@inertiajs/react';
import { type PaginatedData, type Department } from '@/types';
import { usePaginatedData } from '@/hooks/use-pagination';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DepartmentsIndexProps {
    departments?: PaginatedData<Department>;
}

export default function DepartmentsIndex({ departments }: DepartmentsIndexProps) {
    const safeDepartments = usePaginatedData<Department>(departments);

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus divisi ini?')) {
            router.delete(route('departments.destroy', id));
        }
    };

    return (
        <>
            <Head title="Divisi" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Divisi</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Kelola divisi dan departemen
                        </p>
                    </div>
                    <Link href="/departments/create">
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Divisi
                        </Button>
                    </Link>
                </div>

                {/* Table */}
                <div className="bg-card rounded-lg border shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Nama
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Deskripsi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Jumlah Jabatan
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
                                {safeDepartments.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                                            Belum ada data divisi
                                        </td>
                                    </tr>
                                ) : (
                                    safeDepartments.data.map((department) => (
                                        <tr key={department.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-foreground">
                                                {department.name}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {department.description || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {department.positions_count || 0}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                {department.employees_count || 0}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={route('departments.edit', department.id)}
                                                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(department.id)}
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
                    {safeDepartments.meta.last_page > 1 && safeDepartments.links.length > 0 && (
                        <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {safeDepartments.meta.current_page} dari {safeDepartments.meta.last_page} halaman
                            </div>
                            <div className="flex items-center gap-2">
                                {safeDepartments.links.map((link, index) => (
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