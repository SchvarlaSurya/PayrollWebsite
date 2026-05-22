export * from './auth';
export * from './navigation';
export * from './ui';

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

export interface Department {
  id: number;
  name: string;
  description: string | null;
  positions_count?: number;
  employees_count?: number;
}

export interface Position {
  id: number;
  name: string;
  department_id: number;
  base_salary: number;
  department?: Department;
  employees_count?: number;
}

export interface Employee {
  id: number;
  employee_code: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  position_id: number;
  join_date: string;
  status: 'active' | 'inactive';
  position?: Position;
}

export interface SalaryComponent {
  id: number;
  name: string;
  type: 'allowance' | 'deduction';
  amount: number;
  is_fixed: boolean;
}

export interface PayrollDetail {
  id: number;
  payroll_id: number;
  salary_component_id: number | null;
  component_name: string;
  type: 'allowance' | 'deduction';
  amount: number;
}

export interface Payroll {
  id: number;
  employee_id: number;
  month: number;
  year: number;
  basic_salary: number;
  total_allowance: number;
  total_deduction: number;
  net_salary: number;
  status: 'draft' | 'paid';
  notes: string | null;
  created_at?: string;
  updated_at?: string;
  employee?: Employee;
  payroll_details?: PayrollDetail[];
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface PaginatedData<T> {
  data: T[];
  links: PaginationLink[];
  meta: PaginationMeta;
}

export interface PageProps {
  auth: { user: User };
  flash: { success?: string; error?: string };
}

export interface DashboardStats {
  totalEmployees: number;
  totalPayrollsThisMonth: number;
  totalSalaryThisMonth: number;
  paidCount: number;
  draftCount: number;
}

export interface SalaryInfo {
  basic_salary: number;
  position_name: string;
  department_name: string;
}

export interface ReportSummary {
  total_basic: number;
  total_allowance: number;
  total_deduction: number;
  total_net: number;
}
