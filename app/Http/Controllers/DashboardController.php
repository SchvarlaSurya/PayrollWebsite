<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Payroll;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $now = now();

        return Inertia::render('dashboard', [
            'stats' => [
                'totalEmployees' => Employee::active()->count(),
                'totalPayrollsThisMonth' => Payroll::where('month', $now->month)->where('year', $now->year)->count(),
                'totalSalaryThisMonth' => Payroll::where('month', $now->month)->where('year', $now->year)->sum('net_salary'),
                'paidCount' => Payroll::where('month', $now->month)->where('year', $now->year)->where('status', 'paid')->count(),
                'draftCount' => Payroll::where('month', $now->month)->where('year', $now->year)->where('status', 'draft')->count(),
            ],
            'recentPayrolls' => Payroll::with('employee.position.department')
                ->latest()
                ->limit(5)
                ->get(),
        ]);
    }
}