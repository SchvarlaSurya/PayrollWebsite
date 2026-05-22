import { useEffect } from 'react';

const LOG_PREFIX = '[app:error-listener]';

function logError(context: string, data: unknown): void {
    console.group(`${LOG_PREFIX} ${context}`);
    console.error('Event data:', data);
    console.groupEnd();
}

export default function GlobalErrorListeners() {
    useEffect(() => {
        const handleError = (event: ErrorEvent) => {
            // Skip known benign errors
            if (
                event.message?.includes('ResizeObserver') ||
                event.message?.includes('Non-Error promise')
            ) {
                return;
            }

            logError('window:error', {
                message: event.error?.message ?? event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                stack: event.error?.stack,
            });

            // Track pagination-related errors specifically
            if (
                event.message?.includes('last_page') ||
                event.message?.includes('current_page') ||
                event.message?.includes('meta') ||
                event.message?.includes('undefined')
            ) {
                console.warn('[app:pagination-error-detected]', event.message);
            }
        };

        const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
            logError('unhandledrejection', {
                reason: event.reason,
                stack: event.reason?.stack,
            });
        };

        const handleInertiaError = (event: Event) => {
            const inertiaEvent = event as CustomEvent;
            logError('inertia:error', {
                detail: inertiaEvent.detail,
            });
        };

        const handleInertiaHttpException = (event: Event) => {
            const inertiaEvent = event as CustomEvent;
            logError('inertia:httpException', {
                detail: inertiaEvent.detail,
            });

            if (inertiaEvent.detail?.status === 404) {
                console.warn('[app:404-page-not-found]', inertiaEvent.detail);
            }
        };

        const handleInertiaNetworkError = (event: Event) => {
            logError('inertia:networkError', {
                type: 'network',
                timestamp: new Date().toISOString(),
            });
        };

        const handleInertiaInvalidResponse = (event: Event) => {
            const inertiaEvent = event as CustomEvent;
            logError('inertia:invalidResponse', {
                detail: inertiaEvent.detail,
            });
        };

        window.addEventListener('error', handleError);
        window.addEventListener('unhandledrejection', handleUnhandledRejection);
        window.addEventListener('inertia:error', handleInertiaError);
        window.addEventListener('inertia:httpException', handleInertiaHttpException);
        window.addEventListener('inertia:networkError', handleInertiaNetworkError);
        window.addEventListener('inertia:invalidResponse', handleInertiaInvalidResponse);

        return () => {
            window.removeEventListener('error', handleError);
            window.removeEventListener('unhandledrejection', handleUnhandledRejection);
            window.removeEventListener('inertia:error', handleInertiaError);
            window.removeEventListener('inertia:httpException', handleInertiaHttpException);
            window.removeEventListener('inertia:networkError', handleInertiaNetworkError);
            window.removeEventListener('inertia:invalidResponse', handleInertiaInvalidResponse);
        };
    }, []);

    return null;
}