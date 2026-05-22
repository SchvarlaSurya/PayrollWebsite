import { Head, Link } from '@inertiajs/react';
import { type Payroll } from '@/types';
import { formatRupiah, monthName, formatDate } from '@/utils/format';
import { Printer, FileDown, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PayrollSlipProps {
    payroll: Payroll;
}

export default function PayrollSlip({ payroll }: PayrollSlipProps) {
    const allowances = payroll.payroll_details?.filter((d) => d.type === 'allowance') || [];
    const deductions = payroll.payroll_details?.filter((d) => d.type === 'deduction') || [];
    const maxRows = Math.max(allowances.length, deductions.length + 1);

    const handlePrint = () => {
        window.print();
    };

    return (
        <>
            <Head title={`Slip Gaji - ${payroll.employee?.name || 'Employee'}`} />

            <div className="min-h-screen bg-muted p-4 md:p-8">
                {/* Actions - hidden on print */}
                <div className="flex items-center justify-between mb-6 no-print">
                    <Link
                        href={route('payrolls.show', payroll.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors border"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali
                    </Link>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" onClick={handlePrint}>
                            <Printer className="h-4 w-4 mr-2" />
                            Print
                        </Button>
                        <Button variant="outline" asChild>
                            <a href={route('payrolls.slip.pdf', payroll.id)} target="_blank">
                                <FileDown className="h-4 w-4 mr-2" />
                                Download PDF
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Slip Content */}
                <div className="max-w-3xl mx-auto bg-card shadow-lg rounded-lg overflow-hidden">
                    {/* Header */}
                    <div className="bg-sidebar text-sidebar-foreground p-6 text-center">
                        <h1 className="text-2xl font-bold">PT. MAJU BERSAMA</h1>
                        <p className="text-sm text-sidebar-foreground/70 mt-1">Jl. Sudirman No. 123, Jakarta | (021) 555-0100</p>
                        <h2 className="text-xl font-semibold mt-4">
                            SLIP GAJI - {monthName(payroll.month).toUpperCase()} {payroll.year}
                        </h2>
                    </div>

                    {/* Employee Info */}
                    <div className="p-6 border-b border-border">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <table className="w-full text-sm">
                                    <tbody>
                                        <tr>
                                            <td className="text-muted-foreground w-24">Nama</td>
                                            <td className="text-foreground font-medium">: {payroll.employee?.name}</td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground">Jabatan</td>
                                            <td className="text-foreground">: {payroll.employee?.position?.name}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div>
                                <table className="w-full text-sm">
                                    <tbody>
                                        <tr>
                                            <td className="text-muted-foreground w-24">Kode</td>
                                            <td className="text-foreground font-medium font-mono">: {payroll.employee?.employee_code}</td>
                                        </tr>
                                        <tr>
                                            <td className="text-muted-foreground">Divisi</td>
                                            <td className="text-foreground">: {payroll.employee?.position?.department?.name}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Payroll Details */}
                    <div className="p-6">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-muted/50">
                                    <th className="py-2 px-3 text-left font-semibold text-muted-foreground border border-border">
                                        Pendapatan
                                    </th>
                                    <th className="py-2 px-3 text-right font-semibold text-muted-foreground border border-border w-32">
                                        Jumlah
                                    </th>
                                    <th className="py-2 px-3 text-left font-semibold text-muted-foreground border border-border">
                                        Potongan
                                    </th>
                                    <th className="py-2 px-3 text-right font-semibold text-muted-foreground border border-border w-32">
                                        Jumlah
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Basic Salary Row */}
                                <tr>
                                    <td className="py-2 px-3 border border-border text-foreground">
                                        Gaji Pokok
                                    </td>
                                    <td className="py-2 px-3 border border-border text-right text-foreground">
                                        {formatRupiah(payroll.basic_salary)}
                                    </td>
                                    <td className="py-2 px-3 border border-border"></td>
                                    <td className="py-2 px-3 border border-border"></td>
                                </tr>
                                {/* Dynamic Rows */}
                                {Array.from({ length: maxRows }).map((_, index) => (
                                    <tr key={index}>
                                        <td className="py-2 px-3 border border-border text-foreground">
                                            {allowances[index]?.component_name || ''}
                                        </td>
                                        <td className="py-2 px-3 border border-border text-right text-emerald-600">
                                            {allowances[index] ? formatRupiah(allowances[index].amount) : ''}
                                        </td>
                                        <td className="py-2 px-3 border border-border text-foreground">
                                            {deductions[index]?.component_name || ''}
                                        </td>
                                        <td className="py-2 px-3 border border-border text-right text-destructive">
                                            {deductions[index] ? formatRupiah(deductions[index].amount) : ''}
                                        </td>
                                    </tr>
                                ))}
                                {/* Totals */}
                                <tr className="bg-muted/50 font-semibold">
                                    <td className="py-2 px-3 border border-border text-foreground">
                                        Total Pendapatan
                                    </td>
                                    <td className="py-2 px-3 border border-border text-right text-emerald-700">
                                        {formatRupiah(payroll.basic_salary + payroll.total_allowance)}
                                    </td>
                                    <td className="py-2 px-3 border border-border text-foreground">
                                        Total Potongan
                                    </td>
                                    <td className="py-2 px-3 border border-border text-right text-red-700">
                                        {formatRupiah(payroll.total_deduction)}
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        {/* Net Salary */}
                        <div className="mt-6 flex justify-end">
                            <div className="text-right">
                                <p className="text-sm text-muted-foreground">GAJI BERSIH</p>
                                <p className="text-3xl font-bold text-primary mt-1">
                                    {formatRupiah(payroll.net_salary)}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    ({payroll.net_salary.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).replace('Rp', '').trim()})
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Signature */}
                    <div className="px-6 pb-6">
                        <div className="flex justify-between mt-8">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">HRD Manager</p>
                                <div className="h-16"></div>
                                <p className="text-sm border-t border-border pt-1">( _______________ )</p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Tanggal: {new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                                <div className="h-16"></div>
                                <p className="text-sm border-t border-border pt-1">( {payroll.employee?.name} )</p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-muted/50 p-4 text-center text-xs text-muted-foreground">
                        Slip gaji ini dicetak pada {formatDate(new Date().toISOString())}
                    </div>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    .no-print {
                        display: none !important;
                    }
                    body {
                        background: white !important;
                        padding: 0 !important;
                    }
                    .bg-muted {
                        background: white !important;
                    }
                    .max-w-3xl {
                        max-width: none !important;
                        box-shadow: none !important;
                    }
                }
            `}</style>
        </>
    );
}