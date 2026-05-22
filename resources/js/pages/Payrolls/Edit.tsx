import { Head, Link, useForm } from '@inertiajs/react';
import axios from 'axios';
import { ArrowLeft, Plus, X, Calculator, Loader2 } from 'lucide-react';
import { type Payroll, type Employee, type SalaryComponent, type PayrollDetail } from '@/types';
import { formatRupiah, months } from '@/utils/format';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface PayrollEditProps {
    payroll: Payroll;
    employees: Employee[];
    salaryComponents: SalaryComponent[];
}

interface DetailRow {
    salary_component_id: number | null;
    component_name: string;
    type: 'allowance' | 'deduction';
    amount: number;
}

export default function PayrollEdit({ payroll, employees, salaryComponents }: PayrollEditProps) {
    const existingDetails: DetailRow[] = (payroll.payroll_details || []).map((d: PayrollDetail) => ({
        salary_component_id: d.salary_component_id,
        component_name: d.component_name,
        type: d.type as 'allowance' | 'deduction',
        amount: d.amount,
    }));

    const { data, setData, put, errors, processing } = useForm({
        employee_id: payroll.employee_id,
        month: payroll.month,
        year: payroll.year,
        basic_salary: payroll.basic_salary,
        notes: payroll.notes || '',
        details: existingDetails,
    });

    const handleEmployeeChange = async (employeeId: string) => {
        setData('employee_id', Number(employeeId));
        if (employeeId && employeeId !== payroll.employee_id.toString()) {
            try {
                const res = await axios.get(`/employees/${employeeId}/salary-info`);
                setData('basic_salary', res.data.basic_salary);
            } catch (error) {
                console.error('Failed to fetch salary info', error);
            }
        }
    };

    const addDetail = () => {
        setData('details', [
            ...data.details,
            { salary_component_id: null, component_name: '', type: 'allowance', amount: 0 },
        ]);
    };

    const removeDetail = (index: number) => {
        setData(
            'details',
            data.details.filter((_, i) => i !== index)
        );
    };

    const updateDetail = (index: number, field: keyof DetailRow, value: string | number) => {
        const newDetails = [...data.details];
        (newDetails[index] as unknown as Record<string, unknown>)[field] = value;
        setData('details', newDetails);
    };

    const loadFromComponents = () => {
        const rows: DetailRow[] = salaryComponents.map((sc) => ({
            salary_component_id: sc.id,
            component_name: sc.name,
            type: sc.type as 'allowance' | 'deduction',
            amount: sc.amount,
        }));
        setData('details', rows);
    };

    const totalAllowance = data.details
        .filter((d) => d.type === 'allowance')
        .reduce((sum, d) => sum + Number(d.amount), 0);
    const totalDeduction = data.details
        .filter((d) => d.type === 'deduction')
        .reduce((sum, d) => sum + Number(d.amount), 0);
    const netSalary = Number(data.basic_salary) + totalAllowance - totalDeduction;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('payrolls.update', payroll.id));
    };

    return (
        <>
            <Head title="Edit Payroll" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/payrolls"
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Edit Payroll</h1>
                        <p className="text-sm text-muted-foreground mt-1">Edit data payroll</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Employee Selection Card */}
                    <div className="bg-card rounded-lg border shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-foreground mb-4">Informasi Karyawan</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">
                                    Karyawan <span className="text-destructive">*</span>
                                </label>
                                <select
                                    value={data.employee_id}
                                    onChange={(e) => handleEmployeeChange(e.target.value)}
                                    className={`w-full h-10 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${
                                        errors.employee_id ? 'border-destructive' : 'border-input'
                                    }`}
                                >
                                    <option value="">Pilih Karyawan</option>
                                    {employees.map((emp) => (
                                        <option key={emp.id} value={emp.id}>
                                            {emp.name} - {emp.position?.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.employee_id && (
                                    <p className="text-sm text-destructive">{errors.employee_id}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">
                                        Bulan <span className="text-destructive">*</span>
                                    </label>
                                    <select
                                        value={data.month}
                                        onChange={(e) => setData('month', parseInt(e.target.value))}
                                        className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                    >
                                        {months.map((m) => (
                                            <option key={m.value} value={m.value}>
                                                {m.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">
                                        Tahun <span className="text-destructive">*</span>
                                    </label>
                                    <Input
                                        type="number"
                                        value={data.year}
                                        onChange={(e) => setData('year', parseInt(e.target.value))}
                                        min="2000"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Gaji Pokok <span className="text-destructive">*</span>
                            </label>
                            <Input
                                type="number"
                                value={data.basic_salary}
                                onChange={(e) => setData('basic_salary', parseFloat(e.target.value) || 0)}
                                min="0"
                                className={errors.basic_salary ? 'border-destructive' : ''}
                            />
                        </div>
                    </div>

                    {/* Salary Components Card */}
                    <div className="bg-card rounded-lg border shadow-sm p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-foreground">Komponen Gaji</h2>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={loadFromComponents}
                            >
                                <Calculator className="h-4 w-4 mr-2" />
                                Load Komponen Default
                            </Button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-muted/50 border-b">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                                            Nama Komponen
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase w-32">
                                            Jenis
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase w-40">
                                            Jumlah
                                        </th>
                                        <th className="px-4 py-3 w-16"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {data.details.map((detail, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-2">
                                                <Input
                                                    type="text"
                                                    value={detail.component_name}
                                                    onChange={(e) => updateDetail(index, 'component_name', e.target.value)}
                                                    placeholder="Nama komponen"
                                                />
                                            </td>
                                            <td className="px-4 py-2">
                                                <select
                                                    value={detail.type}
                                                    onChange={(e) =>
                                                        updateDetail(index, 'type', e.target.value as 'allowance' | 'deduction')
                                                    }
                                                    className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                                >
                                                    <option value="allowance">Tunjangan</option>
                                                    <option value="deduction">Potongan</option>
                                                </select>
                                            </td>
                                            <td className="px-4 py-2">
                                                <Input
                                                    type="number"
                                                    value={detail.amount || ''}
                                                    onChange={(e) => updateDetail(index, 'amount', parseFloat(e.target.value) || 0)}
                                                    min="0"
                                                />
                                            </td>
                                            <td className="px-4 py-2">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeDetail(index)}
                                                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addDetail}
                            className="mt-4 border-dashed"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Komponen
                        </Button>

                        {errors.details && (
                            <p className="mt-2 text-sm text-destructive">{errors.details}</p>
                        )}
                    </div>

                    {/* Summary Card */}
                    <div className="bg-card rounded-lg border shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-foreground mb-4">Ringkasan</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="p-4 bg-muted/50 rounded-lg">
                                <p className="text-sm text-muted-foreground">Gaji Pokok</p>
                                <p className="text-lg font-semibold text-foreground">
                                    {formatRupiah(Number(data.basic_salary))}
                                </p>
                            </div>
                            <div className="p-4 bg-emerald-50 rounded-lg">
                                <p className="text-sm text-emerald-600">Total Tunjangan</p>
                                <p className="text-lg font-semibold text-emerald-700">
                                    +{formatRupiah(totalAllowance)}
                                </p>
                            </div>
                            <div className="p-4 bg-red-50 rounded-lg">
                                <p className="text-sm text-red-600">Total Potongan</p>
                                <p className="text-lg font-semibold text-red-700">
                                    -{formatRupiah(totalDeduction)}
                                </p>
                            </div>
                            <div className="p-4 bg-primary/5 rounded-lg">
                                <p className="text-sm text-primary">Gaji Bersih</p>
                                <p className="text-xl font-bold text-primary">
                                    {formatRupiah(netSalary)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Notes Card */}
                    <div className="bg-card rounded-lg border shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-foreground mb-4">Catatan</h2>
                        <textarea
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                            rows={3}
                            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                            placeholder="Catatan (opsional)"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <Button type="submit" disabled={processing}>
                            {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/payrolls">Batal</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}