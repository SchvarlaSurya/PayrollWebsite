import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';

const badgeVariants = cva(
    'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
    {
        variants: {
            variant: {
                default: 'border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80',
                secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
                destructive: 'border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80',
                outline: 'text-foreground',
                success: 'border-transparent bg-emerald-100 text-emerald-700 shadow',
                warning: 'border-transparent bg-amber-100 text-amber-700 shadow',
                info: 'border-transparent bg-blue-100 text-blue-700 shadow',
                inactive: 'border-transparent bg-gray-100 text-gray-600 shadow',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
    children: ReactNode;
}

export function Badge({ className, variant, ...props }: BadgeProps) {
    return <div className={badgeVariants({ variant }) + ' ' + className} {...props} />;
}

interface StatusBadgeProps {
    status: string;
    variant?: 'default' | 'success' | 'warning' | 'info' | 'inactive';
}

export function StatusBadge({ status, variant }: StatusBadgeProps) {
    const statusConfig: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
        active: { label: 'Aktif', variant: 'success' },
        inactive: { label: 'Nonaktif', variant: 'inactive' },
        paid: { label: 'Lunas', variant: 'success' },
        draft: { label: 'Draft', variant: 'warning' },
        allowance: { label: 'Tunjangan', variant: 'info' },
        deduction: { label: 'Potongan', variant: 'inactive' },
    };

    const config = statusConfig[status] || { label: status, variant: 'default' };

    return <Badge variant={variant || config.variant}>{config.label}</Badge>;
}