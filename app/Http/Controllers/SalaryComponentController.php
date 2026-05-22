<?php

namespace App\Http\Controllers;

use App\Models\SalaryComponent;
use App\Support\InertiaPagination;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;

class SalaryComponentController extends Controller
{
    public function index(): Response
    {
        $salaryComponents = SalaryComponent::orderBy('type')
            ->orderBy('name')
            ->paginate(10);

        return Inertia::render('SalaryComponents/Index', [
            'salaryComponents' => InertiaPagination::format($salaryComponents),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('SalaryComponents/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:allowance,deduction',
            'amount' => 'required|numeric|min:0',
            'is_fixed' => 'boolean',
        ]);

        SalaryComponent::create($validated);

        return redirect()->route('salary-components.index')
            ->with('success', 'Komponen gaji berhasil ditambahkan.');
    }

    public function edit(SalaryComponent $salaryComponent): Response
    {
        return Inertia::render('SalaryComponents/Edit', [
            'salaryComponent' => $salaryComponent,
        ]);
    }

    public function update(Request $request, SalaryComponent $salaryComponent)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:allowance,deduction',
            'amount' => 'required|numeric|min:0',
            'is_fixed' => 'boolean',
        ]);

        $salaryComponent->update($validated);

        return redirect()->route('salary-components.index')
            ->with('success', 'Komponen gaji berhasil diperbarui.');
    }

    public function destroy(SalaryComponent $salaryComponent)
    {
        $salaryComponent->delete();

        return redirect()->route('salary-components.index')
            ->with('success', 'Komponen gaji berhasil dihapus.');
    }
}
