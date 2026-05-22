import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { type SalaryComponent } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SalaryComponentEditProps {
    salaryComponent: SalaryComponent;
}

export default function SalaryComponentEdit({ salaryComponent }: SalaryComponentEditProps) {
    const { data, setData, put, errors, processing } = useForm({
        name: salaryComponent.name || '',
        type: salaryComponent.type || 'allowance',
        amount: salaryComponent.amount || '',
        is_fixed: salaryComponent.is_fixed || false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('salary-components.update', salaryComponent.id));
    };

    return (
        <>
            <Head title="Edit Komponen Gaji" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/salary-components"
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Edit Komponen Gaji</h1>
                        <p className="text-sm text-muted-foreground mt-1">Edit data komponen gaji</p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-card rounded-lg border shadow-sm p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Nama Komponen <span className="text-destructive">*</span>
                            </label>
                            <Input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Contoh: Tunjangan Transport"
                                className={errors.name ? 'border-destructive' : ''}
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium text-foreground">
                                Jenis <span className="text-destructive">*</span>
                            </label>
                            <div className="flex gap-6">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="allowance"
                                        checked={data.type === 'allowance'}
                                        onChange={() => setData('type', 'allowance')}
                                        className="h-4 w-4 text-primary focus:ring-primary"
                                    />
                                    <span className="text-sm text-foreground">Tunjangan</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="deduction"
                                        checked={data.type === 'deduction'}
                                        onChange={() => setData('type', 'deduction')}
                                        className="h-4 w-4 text-primary focus:ring-primary"
                                    />
                                    <span className="text-sm text-foreground">Potongan</span>
                                </label>
                            </div>
                            {errors.type && <p className="text-sm text-destructive">{errors.type}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Jumlah (Rp) <span className="text-destructive">*</span>
                            </label>
                            <Input
                                type="number"
                                value={data.amount}
                                onChange={(e) => setData('amount', e.target.value)}
                                placeholder="Contoh: 500000"
                                min="0"
                                className={errors.amount ? 'border-destructive' : ''}
                            />
                            {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                        </div>

                        <div className="flex items-center">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.is_fixed}
                                    onChange={(e) => setData('is_fixed', e.target.checked)}
                                    className="h-4 w-4 rounded border-input text-primary focus:ring-primary"
                                />
                                <span className="text-sm text-foreground">Komponen tetap (selalu diterapkan)</span>
                            </label>
                        </div>

                        <div className="flex items-center gap-3 pt-4">
                            <Button type="submit" disabled={processing}>
                                {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </Button>
                            <Button type="button" variant="outline" asChild>
                                <Link href="/salary-components">Batal</Link>
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}