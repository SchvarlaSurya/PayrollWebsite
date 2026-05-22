import type { Auth } from '@/types/auth';

declare global {
    type RouteParam = string | number;
    type RouteParams = RouteParam | RouteParam[] | Record<string, RouteParam>;

    const route: (name: string, params?: RouteParams) => string;

    interface Window {
        route: typeof route;
    }
}

declare module 'react' {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
