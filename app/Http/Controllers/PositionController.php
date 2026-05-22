<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Position;
use App\Support\InertiaPagination;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;

class PositionController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Position::with('department')->withCount('employees');

        if ($request->has('department_id') && $request->department_id) {
            $query->where('department_id', $request->department_id);
        }

        $positions = $query->paginate(10)->withQueryString();
        $departments = Department::all();

        return Inertia::render('Positions/Index', [
            'positions' => InertiaPagination::format($positions),
            'departments' => $departments,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Positions/Create', [
            'departments' => Department::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'department_id' => 'required|exists:departments,id',
            'base_salary' => 'required|numeric|min:0',
        ]);

        Position::create($validated);

        return redirect()->route('positions.index')
            ->with('success', 'Jabatan berhasil ditambahkan.');
    }

    public function edit(Position $position): Response
    {
        return Inertia::render('Positions/Edit', [
            'position' => $position,
            'departments' => Department::all(),
        ]);
    }

    public function update(Request $request, Position $position)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'department_id' => 'required|exists:departments,id',
            'base_salary' => 'required|numeric|min:0',
        ]);

        $position->update($validated);

        return redirect()->route('positions.index')
            ->with('success', 'Jabatan berhasil diperbarui.');
    }

    public function destroy(Position $position)
    {
        if ($position->employees()->exists()) {
            return redirect()->back()
                ->with('error', 'Jabatan tidak dapat dihapus karena masih memiliki karyawan.');
        }

        $position->delete();

        return redirect()->route('positions.index')
            ->with('success', 'Jabatan berhasil dihapus.');
    }
}
