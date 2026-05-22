import AppLogo from '@/components/app-logo';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 p-6">
            <div className="w-full max-w-md">
                <div className="rounded-2xl bg-white px-8 py-10 shadow-xl">
                    {children}
                </div>
                <p className="mt-6 text-center text-xs text-gray-400">
                    &copy; {new Date().getFullYear()} PayrollApp. Hak Cipta Dilindungi.
                </p>
            </div>
        </div>
    );
}