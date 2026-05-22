import { createInertiaApp } from '@inertiajs/react';
import ErrorBoundary from '@/components/error-boundary';
import GlobalErrorListeners from '@/components/global-error-listeners';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import PayrollLayout from '@/layouts/PayrollLayout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

type RouteParam = string | number;
type RouteParams = RouteParam | RouteParam[] | Record<string, RouteParam>;

const paramValue = (params?: RouteParams, key?: string): RouteParam | undefined => {
    if (params === undefined) {
        return undefined;
    }

    if (Array.isArray(params)) {
        return params[0];
    }

    if (typeof params === 'object') {
        return key && params[key] !== undefined ? params[key] : Object.values(params)[0];
    }

    return params;
};

const routes: Record<string, (params?: RouteParams) => string> = {
    'departments.store': () => '/departments',
    'departments.update': (params) => `/departments/${paramValue(params, 'department')}`,
    'departments.destroy': (params) => `/departments/${paramValue(params, 'department')}`,
    'departments.edit': (params) => `/departments/${paramValue(params, 'department')}/edit`,
    'employees.store': () => '/employees',
    'employees.update': (params) => `/employees/${paramValue(params, 'employee')}`,
    'employees.destroy': (params) => `/employees/${paramValue(params, 'employee')}`,
    'employees.edit': (params) => `/employees/${paramValue(params, 'employee')}/edit`,
    'payrolls.store': () => '/payrolls',
    'payrolls.update': (params) => `/payrolls/${paramValue(params, 'payroll')}`,
    'payrolls.destroy': (params) => `/payrolls/${paramValue(params, 'payroll')}`,
    'payrolls.show': (params) => `/payrolls/${paramValue(params, 'payroll')}`,
    'payrolls.edit': (params) => `/payrolls/${paramValue(params, 'payroll')}/edit`,
    'payrolls.pay': (params) => `/payrolls/${paramValue(params, 'payroll')}/pay`,
    'payrolls.slip': (params) => `/payrolls/${paramValue(params, 'payroll')}/slip`,
    'payrolls.slip.pdf': (params) => `/payrolls/${paramValue(params, 'payroll')}/slip/pdf`,
    'positions.store': () => '/positions',
    'positions.update': (params) => `/positions/${paramValue(params, 'position')}`,
    'positions.destroy': (params) => `/positions/${paramValue(params, 'position')}`,
    'positions.edit': (params) => `/positions/${paramValue(params, 'position')}/edit`,
    'salary-components.store': () => '/salary-components',
    'salary-components.update': (params) => `/salary-components/${paramValue(params, 'salary_component')}`,
    'salary-components.destroy': (params) => `/salary-components/${paramValue(params, 'salary_component')}`,
    'salary-components.edit': (params) => `/salary-components/${paramValue(params, 'salary_component')}/edit`,
};

const route = (name: string, params?: RouteParams) => {
    const routeResolver = routes[name];

    if (!routeResolver) {
        throw new Error(`Unknown route: ${name}`);
    }

    return routeResolver(params);
};

Object.assign(globalThis, { route });

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            case ['dashboard', 'Departments', 'Positions', 'Employees', 'SalaryComponents', 'Payrolls', 'Reports'].some(page =>
                name.startsWith(page) || name === page
            ):
                return PayrollLayout;
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <ErrorBoundary>
                <GlobalErrorListeners />
                <TooltipProvider delayDuration={0}>
                    {app}
                    <Toaster />
                </TooltipProvider>
            </ErrorBoundary>
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
