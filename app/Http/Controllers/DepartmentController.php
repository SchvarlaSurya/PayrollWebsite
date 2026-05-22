<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Support\InertiaPagination;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;

class DepartmentController extends Controller
{
    public function index(): Response
    {
        $departments = Department::withCount(['positions', 'employees'])
            ->paginate(10);

        return Inertia::render('Departments/Index', [
            'departments' => InertiaPagination::format($departments),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Departments/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:departments,name',
            'description' => 'nullable|string',
        ]);

        Department::create($validated);

        return redirect()->route('departments.index')
            ->with('success', 'Divisi berhasil ditambahkan.');
    }

    public function edit(Department $department): Response
    {
        return Inertia::render('Departments/Edit', [
            'department' => $department,
        ]);
    }

    public function update(Request $request, Department $department)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:departments,name,' . $department->id,
            'description' => 'nullable|string',
        ]);

        $department->update($validated);

        return redirect()->route('departments.index')
            ->with('success', 'Divisi berhasil diperbarui.');
    }

    public function destroy(Department $department)
    {
        if ($department->positions()->exists()) {
            return redirect()->back()
                ->with('error', 'Divisi tidak dapat dihapus karena masih memiliki jabatan.');
        }

        $department->delete();

        return redirect()->route('departments.index')
            ->with('success', 'Divisi berhasil dihapus.');
    }
}
