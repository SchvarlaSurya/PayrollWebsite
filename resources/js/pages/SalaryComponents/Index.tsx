import { Head, Link, router } from '@inertiajs/react';
import { type PaginatedData, type SalaryComponent } from '@/types';
import { usePaginatedData } from '@/hooks/use-pagination';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge-status';

interface SalaryComponentsIndexProps {
    salaryComponents?: PaginatedData<SalaryComponent>;
}

export default function SalaryComponentsIndex({ salaryComponents }: SalaryComponentsIndexProps) {
    const safeSalaryComponents = usePaginatedData<SalaryComponent>(salaryComponents);

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus komponen gaji ini?')) {
            router.delete(route('salary-components.destroy', id));
        }
    };

    return (
        <>
            <Head title="Komponen Gaji" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Komponen Gaji</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Kelola tunjangan dan potongan gaji
                        </p>
                    </div>
                    <Link href="/salary-components/create">
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Komponen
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
                                        Jenis
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Jumlah
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Tetap
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {safeSalaryComponents.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                                            Belum ada data komponen gaji
                                        </td>
                                    </tr>
                                ) : (
                                    safeSalaryComponents.data.map((component) => (
                                        <tr key={component.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-foreground">
                                                {component.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={component.type} />
                                            </td>
                                            <td className="px-6 py-4 text-sm text-muted-foreground">
                                                Rp {component.amount.toLocaleString('id-ID')}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={component.is_fixed ? 'active' : 'inactive'} variant={component.is_fixed ? 'info' : 'inactive'} />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={route('salary-components.edit', component.id)}
                                                        className="rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(component.id)}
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
                    {safeSalaryComponents.meta.last_page > 1 && safeSalaryComponents.links.length > 0 && (
                        <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {safeSalaryComponents.meta.current_page} dari {safeSalaryComponents.meta.last_page} halaman
                            </div>
                            <div className="flex items-center gap-2">
                                {safeSalaryComponents.links.map((link, index) => (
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