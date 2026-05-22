<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { font-family: Arial, sans-serif; font-size: 12px; color: #333; }
  .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
  .company-name { font-size: 20px; font-weight: bold; }
  .slip-title { font-size: 16px; font-weight: bold; margin: 10px 0; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
  th { background: #f0f0f0; padding: 6px 8px; text-align: left; border: 1px solid #ddd; }
  td { padding: 6px 8px; border: 1px solid #ddd; }
  .net-salary { font-size: 16px; font-weight: bold; color: #1a56db; }
  .signature { display: flex; justify-content: space-between; margin-top: 40px; }
  .sign-box { text-align: center; width: 200px; }
  .sign-line { border-top: 1px solid #333; margin-top: 60px; padding-top: 5px; }
</style>
</head>
<body>
  <div class="header">
    <div class="company-name">PT. MAJU BERSAMA</div>
    <div>Jl. Sudirman No. 123, Jakarta | (021) 555-0100</div>
    <div class="slip-title">SLIP GAJI - {{ \Carbon\Carbon::create()->month($payroll->month)->translatedFormat('F') }} {{ $payroll->year }}</div>
  </div>

  <table>
    <tr>
      <td width="150">Nama</td>
      <td>: {{ $payroll->employee->name }}</td>
      <td width="150">Kode</td>
      <td>: {{ $payroll->employee->employee_code }}</td>
    </tr>
    <tr>
      <td>Jabatan</td>
      <td>: {{ $payroll->employee->position->name }}</td>
      <td>Divisi</td>
      <td>: {{ $payroll->employee->position->department->name }}</td>
    </tr>
  </table>

  <table>
    <thead>
      <tr>
        <th>Pendapatan</th>
        <th>Jumlah</th>
        <th>Potongan</th>
        <th>Jumlah</th>
      </tr>
    </thead>
    <tbody>
      @php
        $allowances = $payroll->payrollDetails->where('type', 'allowance');
        $deductions = $payroll->payrollDetails->where('type', 'deduction');
        $max = max($allowances->count(), $deductions->count());
      @endphp
      <tr>
        <td>Gaji Pokok</td>
        <td>Rp {{ number_format($payroll->basic_salary, 0, ',', '.') }}</td>
        <td></td>
        <td></td>
      </tr>
      @for($i = 0; $i < $max; $i++)
        <tr>
          <td>{{ $allowances->values()->get($i)?->component_name ?? '' }}</td>
          <td>{{ $allowances->values()->get($i) ? 'Rp '.number_format($allowances->values()->get($i)->amount, 0, ',', '.') : '' }}</td>
          <td>{{ $deductions->values()->get($i)?->component_name ?? '' }}</td>
          <td>{{ $deductions->values()->get($i) ? 'Rp '.number_format($deductions->values()->get($i)->amount, 0, ',', '.') : '' }}</td>
        </tr>
      @endfor
      <tr>
        <td><strong>Total Pendapatan</strong></td>
        <td><strong>Rp {{ number_format($payroll->basic_salary + $payroll->total_allowance, 0, ',', '.') }}</strong></td>
        <td><strong>Total Potongan</strong></td>
        <td><strong>Rp {{ number_format($payroll->total_deduction, 0, ',', '.') }}</strong></td>
      </tr>
    </tbody>
  </table>

  <div style="text-align:right; font-size:14px;">
    GAJI BERSIH: <span class="net-salary">Rp {{ number_format($payroll->net_salary, 0, ',', '.') }}</span>
  </div>

  <div class="signature">
    <div class="sign-box"><div class="sign-line">HRD Manager</div></div>
    <div class="sign-box"><div class="sign-line">{{ $payroll->employee->name }}</div></div>
  </div>
</body>
</html>