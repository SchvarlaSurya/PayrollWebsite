import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <div className="flex items-center gap-3">
            <div className="flex items-center justify-center">
                <AppLogoIcon className="size-10" />
            </div>
            <div>
                <span className="text-xl font-bold text-gray-900">PayrollApp</span>
                <p className="text-xs text-gray-500">Sistem Penggajian</p>
            </div>
        </div>
    );
}