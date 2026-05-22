import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { type Position, type Department } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface PositionEditProps {
    position: Position;
    departments: Department[];
}

export default function PositionEdit({ position, departments }: PositionEditProps) {
    const { data, setData, put, errors, processing } = useForm({
        name: position.name || '',
        department_id: position.department_id || '',
        base_salary: position.base_salary || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('positions.update', position.id));
    };

    return (
        <>
            <Head title="Edit Jabatan" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/positions"
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Edit Jabatan</h1>
                        <p className="text-sm text-muted-foreground mt-1">Edit data jabatan</p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-card rounded-lg border shadow-sm p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Nama Jabatan <span className="text-destructive">*</span>
                            </label>
                            <Input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Contoh: Staff HRD"
                                className={errors.name ? 'border-destructive' : ''}
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Divisi <span className="text-destructive">*</span>
                            </label>
                            <select
                                value={data.department_id}
                                onChange={(e) => setData('department_id', e.target.value)}
                                className={`w-full h-10 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${
                                    errors.department_id ? 'border-destructive' : 'border-input'
                                }`}
                            >
                                <option value="">Pilih Divisi</option>
                                {departments.map((dept) => (
                                    <option key={dept.id} value={dept.id}>
                                        {dept.name}
                                    </option>
                                ))}
                            </select>
                            {errors.department_id && <p className="text-sm text-destructive">{errors.department_id}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Gaji Pokok <span className="text-destructive">*</span>
                            </label>
                            <Input
                                type="number"
                                value={data.base_salary}
                                onChange={(e) => setData('base_salary', e.target.value)}
                                placeholder="Contoh: 5000000"
                                min="0"
                                className={errors.base_salary ? 'border-destructive' : ''}
                            />
                            {errors.base_salary && <p className="text-sm text-destructive">{errors.base_salary}</p>}
                        </div>

                        <div className="flex items-center gap-3 pt-4">
                            <Button type="submit" disabled={processing}>
                                {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </Button>
                            <Button type="button" variant="outline" asChild>
                                <Link href="/positions">Batal</Link>
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}