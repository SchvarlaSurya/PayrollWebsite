<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\PositionController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\SalaryComponentController;
use App\Http\Controllers\PayrollController;
use App\Http\Controllers\ReportController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn() => redirect()->route('login'))->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('departments', DepartmentController::class);
    Route::resource('positions', PositionController::class);
    Route::resource('employees', EmployeeController::class);
    Route::resource('salary-components', SalaryComponentController::class);
    Route::resource('payrolls', PayrollController::class);
    Route::post('payrolls/{payroll}/pay', [PayrollController::class, 'markAsPaid'])->name('payrolls.pay');
    Route::get('payrolls/{payroll}/slip', [PayrollController::class, 'slip'])->name('payrolls.slip');
    Route::get('payrolls/{payroll}/slip/pdf', [PayrollController::class, 'slipPdf'])->name('payrolls.slip.pdf');
    Route::get('employees/{employee}/salary-info', [EmployeeController::class, 'salaryInfo'])->name('employees.salary-info');
    Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
});

require __DIR__.'/settings.php';