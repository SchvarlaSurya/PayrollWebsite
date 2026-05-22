<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Payroll;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;

class ReportController extends Controller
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

        if ($request->department_id) {
            $query->whereHas('employee.position', fn($q) => $q->where('department_id', $request->department_id));
        }

        $payrolls = $query->get();
        $departments = Department::all();

        return Inertia::render('Reports/Index', [
            'payrolls' => $payrolls,
            'departments' => $departments,
            'summary' => [
                'total_basic' => $payrolls->sum('basic_salary'),
                'total_allowance' => $payrolls->sum('total_allowance'),
                'total_deduction' => $payrolls->sum('total_deduction'),
                'total_net' => $payrolls->sum('net_salary'),
            ],
            'filters' => $request->only(['month', 'year', 'department_id']),
        ]);
    }
}