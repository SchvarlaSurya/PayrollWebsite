import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { FileQuestion } from 'lucide-react';

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description?: string;
    action?: {
        label: string;
        href?: string;
        onClick?: () => void;
    };
    className?: string;
}

export function EmptyState({
    icon,
    title,
    description,
    action,
    className = '',
}: EmptyStateProps) {
    return (
        <div className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}>
            <div className="rounded-full bg-muted p-4 mb-4">
                {icon || <FileQuestion className="h-8 w-8 text-muted-foreground" />}
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
            {description && (
                <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">
                    {description}
                </p>
            )}
            {action && (
                action.href ? (
                    <Button asChild>
                        <a href={action.href}>{action.label}</a>
                    </Button>
                ) : (
                    <Button onClick={action.onClick}>{action.label}</Button>
                )
            )}
        </div>
    );
}