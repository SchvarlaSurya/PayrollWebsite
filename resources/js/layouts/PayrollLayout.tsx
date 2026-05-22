import { Link, usePage, useForm } from '@inertiajs/react';
import { useState, useEffect, type PropsWithChildren } from 'react';
import {
    LayoutDashboard,
    Users,
    Briefcase,
    Building2,
    Coins,
    FileText,
    BarChart3,
    Menu,
    X,
    LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/employees', label: 'Karyawan', icon: Users },
    { href: '/positions', label: 'Jabatan', icon: Briefcase },
    { href: '/departments', label: 'Divisi', icon: Building2 },
    { href: '/salary-components', label: 'Komponen Gaji', icon: Coins },
    { href: '/payrolls', label: 'Penggajian', icon: FileText },
    { href: '/reports', label: 'Laporan', icon: BarChart3 },
];

export default function PayrollLayout({ children }: PropsWithChildren) {
    const page = usePage<{
        auth: { user: { name: string; email: string } | null };
        flash: { success?: string; error: string };
    }>();
    const { auth, flash } = page.props;

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showFlash, setShowFlash] = useState(false);
    const [flashData, setFlashData] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    const { post } = useForm();

    const currentPath = page.url.split('?')[0] ?? '';

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setFlashData({
                type: flash.success ? 'success' : 'error',
                message: (flash.success || flash.error || '') as string,
            });
            setShowFlash(true);
            const timer = setTimeout(() => setShowFlash(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    const handleLogout = () => {
        if (confirm('Apakah Anda yakin ingin keluar?')) {
            post('/logout');
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 z-50 h-full w-64 bg-sidebar text-sidebar-foreground transition-transform lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {/* Logo */}
                <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                            P
                        </div>
                        <span className="text-lg font-bold">PayrollApp</span>
                    </Link>
                    <button
                        className="rounded-lg p-1.5 hover:bg-sidebar-accent lg:hidden transition-colors"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close sidebar"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="mt-4 px-3">
                    <ul className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = currentPath === item.href || currentPath.startsWith(item.href + '/');
                            const Icon = item.icon;
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                                            isActive
                                                ? 'bg-primary text-primary-foreground font-medium'
                                                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
                                        }`}
                                        onClick={() => setSidebarOpen(false)}
                                    >
                                        <Icon className="h-5 w-5" />
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="lg:ml-64">
                {/* Header */}
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 shadow-sm lg:px-6">
                    <div className="flex items-center gap-4">
                        <button
                            className="rounded-lg p-2 hover:bg-muted transition-colors lg:hidden"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open sidebar"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        {auth?.user && (
                            <span className="text-sm text-muted-foreground">
                                <span className="font-medium text-foreground">{auth.user.name}</span>
                            </span>
                        )}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleLogout}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                            <LogOut className="h-4 w-4 mr-2" />
                            Keluar
                        </Button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4 lg:p-6">
                    {children}
                </main>
            </div>

            {/* Flash Messages */}
            {showFlash && flashData && (
                <div
                    className={`fixed right-4 top-20 z-50 flex items-center gap-2 rounded-lg px-4 py-3 shadow-lg transition-all ${
                        flashData.type === 'success'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-destructive text-destructive-foreground'
                    }`}
                    role="alert"
                >
                    <span className="text-sm font-medium">{flashData.message}</span>
                    <button
                        onClick={() => setShowFlash(false)}
                        className="ml-2 rounded-lg p-1 hover:bg-black/10 transition-colors"
                        aria-label="Close notification"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            )}
        </div>
    );
}