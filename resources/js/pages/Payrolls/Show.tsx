import { Head, Link, router } from '@inertiajs/react';
import { formatRupiah, monthName, formatDate } from '@/utils/format';
import { type Payroll } from '@/types';
import { ArrowLeft, Printer, FileDown, Check, Edit, Trash, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge-status';

interface PayrollShowProps {
    payroll: Payroll;
}

export default function PayrollShow({ payroll }: PayrollShowProps) {
    const allowances = payroll.payroll_details?.filter((d) => d.type === 'allowance') || [];
    const deductions = payroll.payroll_details?.filter((d) => d.type === 'deduction') || [];

    const [processing, setProcessing] = router.form ? false : false;

    const handleMarkAsPaid = () => {
        if (confirm('Tandai payroll ini sebagai lunas?')) {
            router.post(route('payrolls.pay', payroll.id));
        }
    };

    const handleDelete = () => {
        if (confirm('Apakah Anda yakin ingin menghapus payroll ini?')) {
            router.delete(route('payrolls.destroy', payroll.id));
        }
    };

    return (
        <>
            <Head title="Detail Payroll" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/payrolls"
                            className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-foreground">Detail Payroll</h1>
                            <p className="text-sm text-muted-foreground">
                                {monthName(payroll.month)} {payroll.year}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link href={route('payrolls.slip', payroll.id)}>
                                <Printer className="h-4 w-4 mr-2" />
                                Cetak Slip
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <a href={route('payrolls.slip.pdf', payroll.id)} target="_blank">
                                <FileDown className="h-4 w-4 mr-2" />
                                Download PDF
                            </a>
                        </Button>

                        {payroll.status === 'draft' && (
                            <>
                                <Button variant="outline" asChild>
                                    <Link href={route('payrolls.edit', payroll.id)}>
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit
                                    </Link>
                                </Button>
                                <Button variant="default" size="sm" onClick={handleMarkAsPaid}>
                                    <Check className="h-4 w-4 mr-2" />
                                    Tandai Lunas
                                </Button>
                                <Button variant="destructive" size="sm" onClick={handleDelete}>
                                    <Trash className="h-4 w-4 mr-2" />
                                    Hapus
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                {/* Status Badge */}
                <div>
                    <StatusBadge status={payroll.status ?? 'draft'} />
                </div>

                {/* Employee Info Card */}
                <div className="bg-card rounded-lg border shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-foreground mb-4">Informasi Karyawan</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div>
                            <p className="text-sm text-muted-foreground">Nama</p>
                            <p className="text-sm font-medium text-foreground mt-1">{payroll.employee?.name || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Kode</p>
                            <p className="text-sm font-medium text-foreground font-mono mt-1">{payroll.employee?.employee_code || '-'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Jabatan</p>
                            <p className="text-sm font-medium text-foreground mt-1">{payroll.employee?.position?.name || '-'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Divisi</p>
                            <p className="text-sm font-medium text-foreground mt-1">{payroll.employee?.position?.department?.name || '-'}</p>
                        </div>
                    </div>
                </div>

                {/* Payroll Details Card */}
                <div className="bg-card rounded-lg border shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-foreground mb-4">Detail Gaji</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Pendapatan */}
                        <div>
                            <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-3">Pendapatan</h3>
                            <div className="space-y-0">
                                <div className="flex justify-between py-3 border-b border-border">
                                    <span className="text-sm text-muted-foreground">Gaji Pokok</span>
                                    <span className="text-sm font-medium text-foreground">
                                        {formatRupiah(payroll.basic_salary)}
                                    </span>
                                </div>
                                {allowances.map((detail, index) => (
                                    <div key={index} className="flex justify-between py-3 border-b border-border">
                                        <span className="text-sm text-muted-foreground">{detail.component_name}</span>
                                        <span className="text-sm font-medium text-emerald-600">
                                            +{formatRupiah(detail.amount)}
                                        </span>
                                    </div>
                                ))}
                                <div className="flex justify-between py-3 font-semibold">
                                    <span className="text-sm text-foreground">Total Pendapatan</span>
                                    <span className="text-sm font-medium text-emerald-700">
                                        {formatRupiah(payroll.basic_salary + payroll.total_allowance)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Potongan */}
                        <div>
                            <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-3">Potongan</h3>
                            <div className="space-y-0">
                                {deductions.length > 0 ? (
                                    <>
                                        {deductions.map((detail, index) => (
                                            <div key={index} className="flex justify-between py-3 border-b border-border">
                                                <span className="text-sm text-muted-foreground">{detail.component_name}</span>
                                                <span className="text-sm font-medium text-destructive">
                                                    -{formatRupiah(detail.amount)}
                                                </span>
                                            </div>
                                        ))}
                                    </>
                                ) : (
                                    <div className="py-3 text-sm text-muted-foreground">Tidak ada potongan</div>
                                )}
                                <div className="flex justify-between py-3 font-semibold">
                                    <span className="text-sm text-foreground">Total Potongan</span>
                                    <span className="text-sm font-medium text-red-700">
                                        {formatRupiah(payroll.total_deduction)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Summary Card */}
                <div className="bg-primary/5 rounded-lg border border-primary/20 p-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm font-medium text-primary uppercase tracking-wide">GAJI BERSIH</p>
                            <p className="text-3xl font-bold text-primary mt-1">{formatRupiah(payroll.net_salary)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-muted-foreground">Tanggal Dibuat</p>
                            <p className="text-sm text-foreground mt-1">
                                {payroll.created_at ? formatDate(payroll.created_at) : '-'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                {payroll.notes && (
                    <div className="bg-card rounded-lg border shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-foreground mb-2">Catatan</h2>
                        <p className="text-sm text-muted-foreground">{payroll.notes}</p>
                    </div>
                )}
            </div>
        </>
    );
}