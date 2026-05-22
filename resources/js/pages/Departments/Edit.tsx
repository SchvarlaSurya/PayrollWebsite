import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { type Department } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface DepartmentEditProps {
    department: Department;
}

export default function DepartmentEdit({ department }: DepartmentEditProps) {
    const { data, setData, put, errors, processing } = useForm({
        name: department.name || '',
        description: department.description || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('departments.update', department.id));
    };

    return (
        <>
            <Head title="Edit Divisi" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/departments"
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Edit Divisi</h1>
                        <p className="text-sm text-muted-foreground mt-1">Edit data divisi</p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-card rounded-lg border shadow-sm p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Nama Divisi <span className="text-destructive">*</span>
                            </label>
                            <Input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Contoh: HRD"
                                className={errors.name ? 'border-destructive' : ''}
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Deskripsi</label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={4}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                                placeholder="Deskripsi divisi (opsional)"
                            />
                            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                        </div>

                        <div className="flex items-center gap-3 pt-4">
                            <Button type="submit" disabled={processing}>
                                {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </Button>
                            <Button type="button" variant="outline" asChild>
                                <Link href="/departments">Batal</Link>
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}