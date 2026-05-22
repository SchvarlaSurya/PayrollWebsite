<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Department;
use App\Models\Position;
use App\Models\Employee;
use App\Models\SalaryComponent;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        User::create([
            'name' => 'Admin',
            'email' => 'admin@payroll.com',
            'password' => bcrypt('password'),
        ]);

        // Departments
        $hrd = Department::create([
            'name' => 'HRD',
            'description' => 'Human Resource Department',
        ]);

        $eng = Department::create([
            'name' => 'Engineering',
            'description' => 'Software Engineering',
        ]);

        $fin = Department::create([
            'name' => 'Finance',
            'description' => 'Keuangan & Akuntansi',
        ]);

        // Positions
        $staffHrd = Position::create([
            'name' => 'Staff HRD',
            'department_id' => $hrd->id,
            'base_salary' => 4000000,
        ]);

        $managerHrd = Position::create([
            'name' => 'Manager HRD',
            'department_id' => $hrd->id,
            'base_salary' => 9000000,
        ]);

        $backendDev = Position::create([
            'name' => 'Backend Developer',
            'department_id' => $eng->id,
            'base_salary' => 8000000,
        ]);

        $frontendDev = Position::create([
            'name' => 'Frontend Developer',
            'department_id' => $eng->id,
            'base_salary' => 7500000,
        ]);

        $financeStaff = Position::create([
            'name' => 'Finance Staff',
            'department_id' => $fin->id,
            'base_salary' => 5000000,
        ]);

        $financeManager = Position::create([
            'name' => 'Finance Manager',
            'department_id' => $fin->id,
            'base_salary' => 10000000,
        ]);

        // Employees (8 orang)
        Employee::create([
            'employee_code' => 'EMP-001',
            'name' => 'Budi Santoso',
            'email' => 'budi@payroll.com',
            'phone' => '081234567890',
            'address' => 'Jl. Merdeka No. 1, Jakarta',
            'position_id' => $staffHrd->id,
            'join_date' => '2023-01-15',
            'status' => 'active',
        ]);

        Employee::create([
            'employee_code' => 'EMP-002',
            'name' => 'Siti Rahayu',
            'email' => 'siti@payroll.com',
            'phone' => '081234567891',
            'address' => 'Jl. Sudirman No. 5, Jakarta',
            'position_id' => $managerHrd->id,
            'join_date' => '2022-03-20',
            'status' => 'active',
        ]);

        Employee::create([
            'employee_code' => 'EMP-003',
            'name' => 'Ahmad Rizki',
            'email' => 'ahmad@payroll.com',
            'phone' => '081234567892',
            'address' => 'Jl. Gatot Subroto No. 10, Jakarta',
            'position_id' => $backendDev->id,
            'join_date' => '2023-06-01',
            'status' => 'active',
        ]);

        Employee::create([
            'employee_code' => 'EMP-004',
            'name' => 'Dewi Lestari',
            'email' => 'dewi@payroll.com',
            'phone' => '081234567893',
            'address' => 'Jl. Thamrin No. 15, Jakarta',
            'position_id' => $frontendDev->id,
            'join_date' => '2023-08-10',
            'status' => 'active',
        ]);

        Employee::create([
            'employee_code' => 'EMP-005',
            'name' => 'Rudi Hermawan',
            'email' => 'rudi@payroll.com',
            'phone' => '081234567894',
            'address' => 'Jl. HR Rasuna Said No. 20, Jakarta',
            'position_id' => $backendDev->id,
            'join_date' => '2022-11-15',
            'status' => 'active',
        ]);

        Employee::create([
            'employee_code' => 'EMP-006',
            'name' => 'Maya Putri',
            'email' => 'maya@payroll.com',
            'phone' => '081234567895',
            'address' => 'Jl. Ahmad Yani No. 25, Jakarta',
            'position_id' => $frontendDev->id,
            'join_date' => '2024-01-05',
            'status' => 'active',
        ]);

        Employee::create([
            'employee_code' => 'EMP-007',
            'name' => 'Hendra Wijaya',
            'email' => 'hendra@payroll.com',
            'phone' => '081234567896',
            'address' => 'Jl. Diponegoro No. 30, Jakarta',
            'position_id' => $financeStaff->id,
            'join_date' => '2023-04-20',
            'status' => 'active',
        ]);

        Employee::create([
            'employee_code' => 'EMP-008',
            'name' => 'Ani Susilowati',
            'email' => 'ani@payroll.com',
            'phone' => '081234567897',
            'address' => 'Jl. Asia Afrika No. 35, Jakarta',
            'position_id' => $financeManager->id,
            'join_date' => '2021-09-01',
            'status' => 'active',
        ]);

        // Salary Components
        SalaryComponent::insert([
            [
                'name' => 'Tunjangan Transport',
                'type' => 'allowance',
                'amount' => 500000,
                'is_fixed' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Tunjangan Makan',
                'type' => 'allowance',
                'amount' => 300000,
                'is_fixed' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Tunjangan Jabatan',
                'type' => 'allowance',
                'amount' => 1000000,
                'is_fixed' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'BPJS Kesehatan',
                'type' => 'deduction',
                'amount' => 100000,
                'is_fixed' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'PPh 21',
                'type' => 'deduction',
                'amount' => 250000,
                'is_fixed' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}