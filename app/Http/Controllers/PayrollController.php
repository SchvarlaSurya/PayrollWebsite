<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Payroll;
use App\Models\PayrollDetail;
use App\Models\SalaryComponent;
use App\Support\InertiaPagination;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;

class PayrollController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Payroll::with('employee.position.department');

        if ($request->month) {
            $query->where('month', $request->month);
        }

        if ($request->year) {
            $query->where('year', $request->year);
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        $payrolls = $query->latest()->paginate(10)->withQueryString();
        $filters = $request->only(['month', 'year', 'status']);

        return Inertia::render('Payrolls/Index', [
            'payrolls' => InertiaPagination::format($payrolls),
            'filters' => $filters,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Payrolls/Create', [
            'employees' => Employee::active()->with('position')->get(),
            'salaryComponents' => SalaryComponent::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'month' => 'required|integer|between:1,12',
            'year' => 'required|integer|min:2000',
            'basic_salary' => 'required|numeric|min:0',
            'notes' => 'nullable|string',
            'details' => 'required|array|min:1',
            'details.*.component_name' => 'required|string',
            'details.*.type' => 'required|in:allowance,deduction',
            'details.*.amount' => 'required|numeric|min:0',
            'details.*.salary_component_id' => 'nullable|exists:salary_components,id',
        ]);

        $exists = Payroll::where('employee_id', $validated['employee_id'])
            ->where('month', $validated['month'])
            ->where('year', $validated['year'])
            ->exists();

        if ($exists) {
            return back()->withErrors(['employee_id' => 'Payroll untuk karyawan ini di periode tersebut sudah ada.']);
        }

        $allowance = collect($validated['details'])->where('type', 'allowance')->sum('amount');
        $deduction = collect($validated['details'])->where('type', 'deduction')->sum('amount');

        $payroll = Payroll::create([
            'employee_id' => $validated['employee_id'],
            'month' => $validated['month'],
            'year' => $validated['year'],
            'basic_salary' => $validated['basic_salary'],
            'total_allowance' => $allowance,
            'total_deduction' => $deduction,
            'net_salary' => $validated['basic_salary'] + $allowance - $deduction,
            'status' => 'draft',
            'notes' => $validated['notes'] ?? null,
        ]);

        foreach ($validated['details'] as $detail) {
            $payroll->payrollDetails()->create($detail);
        }

        return redirect()->route('payrolls.show', $payroll)
            ->with('success', 'Payroll berhasil dibuat.');
    }

    public function show(Payroll $payroll): Response
    {
        return Inertia::render('Payrolls/Show', [
            'payroll' => $payroll->load('employee.position.department', 'payrollDetails'),
        ]);
    }

    public function edit(Payroll $payroll): Response
    {
        if ($payroll->status === 'paid') {
            abort(403, 'Payroll yang sudah dibayar tidak bisa diedit.');
        }

        return Inertia::render('Payrolls/Edit', [
            'payroll' => $payroll->load('payrollDetails'),
            'employees' => Employee::active()->with('position')->get(),
            'salaryComponents' => SalaryComponent::all(),
        ]);
    }

    public function update(Request $request, Payroll $payroll)
    {
        if ($payroll->status === 'paid') {
            abort(403, 'Payroll yang sudah dibayar tidak bisa diedit.');
        }

        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'month' => 'required|integer|between:1,12',
            'year' => 'required|integer|min:2000',
            'basic_salary' => 'required|numeric|min:0',
            'notes' => 'nullable|string',
            'details' => 'required|array|min:1',
            'details.*.component_name' => 'required|string',
            'details.*.type' => 'required|in:allowance,deduction',
            'details.*.amount' => 'required|numeric|min:0',
            'details.*.salary_component_id' => 'nullable|exists:salary_components,id',
        ]);

        $allowance = collect($validated['details'])->where('type', 'allowance')->sum('amount');
        $deduction = collect($validated['details'])->where('type', 'deduction')->sum('amount');

        $payroll->update([
            'employee_id' => $validated['employee_id'],
            'month' => $validated['month'],
            'year' => $validated['year'],
            'basic_salary' => $validated['basic_salary'],
            'total_allowance' => $allowance,
            'total_deduction' => $deduction,
            'net_salary' => $validated['basic_salary'] + $allowance - $deduction,
            'notes' => $validated['notes'] ?? null,
        ]);

        $payroll->payrollDetails()->delete();

        foreach ($validated['details'] as $detail) {
            $payroll->payrollDetails()->create($detail);
        }

        return redirect()->route('payrolls.show', $payroll)
            ->with('success', 'Payroll berhasil diperbarui.');
    }

    public function destroy(Payroll $payroll)
    {
        if ($payroll->status === 'paid') {
            return redirect()->back()
                ->with('error', 'Payroll yang sudah dibayar tidak bisa dihapus.');
        }

        $payroll->payrollDetails()->delete();
        $payroll->delete();

        return redirect()->route('payrolls.index')
            ->with('success', 'Payroll berhasil dihapus.');
    }

    public function markAsPaid(Payroll $payroll)
    {
        if ($payroll->status === 'paid') {
            return redirect()->back()
                ->with('error', 'Payroll sudah lunas.');
        }

        $payroll->update(['status' => 'paid']);

        return redirect()->back()
            ->with('success', 'Payroll berhasil ditandai sebagai lunas.');
    }

    public function slip(Payroll $payroll): Response
    {
        return Inertia::render('Payrolls/Slip', [
            'payroll' => $payroll->load('employee.position.department', 'payrollDetails'),
        ]);
    }

    public function slipPdf(Payroll $payroll)
    {
        $payroll->load('employee.position.department', 'payrollDetails');

        $pdf = Pdf::loadView('payrolls.slip-pdf', compact('payroll'))
            ->setPaper('A4');

        return $pdf->download("slip-{$payroll->employee->employee_code}-{$payroll->month}-{$payroll->year}.pdf");
    }
}
