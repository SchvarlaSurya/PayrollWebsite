<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Employee;
use App\Models\Position;
use App\Support\InertiaPagination;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;
use Illuminate\Http\JsonResponse;

class EmployeeController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Employee::with('position.department');

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->department_id) {
            $query->whereHas('position', fn($q) => $q->where('department_id', $request->department_id));
        }

        $employees = $query->paginate(10)->withQueryString();
        $departments = Department::all();
        $filters = $request->only(['status', 'department_id']);

        return Inertia::render('Employees/Index', [
            'employees' => InertiaPagination::format($employees),
            'departments' => $departments,
            'filters' => $filters,
        ]);
    }

    public function create(): Response
    {
        $positions = Position::with('department')->get();

        return Inertia::render('Employees/Create', [
            'positions' => $positions,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:employees',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'position_id' => 'required|exists:positions,id',
            'join_date' => 'required|date',
            'status' => 'required|in:active,inactive',
        ]);

        $validated['employee_code'] = Employee::generateCode();

        Employee::create($validated);

        return redirect()->route('employees.index')
            ->with('success', 'Karyawan berhasil ditambahkan.');
    }

    public function edit(Employee $employee): Response
    {
        $positions = Position::with('department')->get();

        return Inertia::render('Employees/Edit', [
            'employee' => $employee->load('position'),
            'positions' => $positions,
        ]);
    }

    public function update(Request $request, Employee $employee)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:employees,email,' . $employee->id,
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'position_id' => 'required|exists:positions,id',
            'join_date' => 'required|date',
            'status' => 'required|in:active,inactive',
        ]);

        $employee->update($validated);

        return redirect()->route('employees.index')
            ->with('success', 'Karyawan berhasil diperbarui.');
    }

    public function destroy(Employee $employee)
    {
        if ($employee->payrolls()->exists()) {
            return redirect()->back()
                ->with('error', 'Karyawan tidak dapat dihapus karena sudah memiliki data penggajian.');
        }

        $employee->delete();

        return redirect()->route('employees.index')
            ->with('success', 'Karyawan berhasil dihapus.');
    }

    public function salaryInfo(Employee $employee): JsonResponse
    {
        return response()->json([
            'basic_salary' => $employee->position->base_salary,
            'position_name' => $employee->position->name,
            'department_name' => $employee->position->department->name,
        ]);
    }
}
