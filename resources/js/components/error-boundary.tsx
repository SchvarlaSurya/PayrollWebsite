import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = {
    children: ReactNode;
};

type State = {
    error: Error | null;
    timestamp: number | null;
    componentStack: string | undefined;
};

interface ErrorLogEntry {
    message: string;
    timestamp: number;
    component?: string;
    stack?: string;
}

const ERROR_LOG_KEY = 'app_error_log';
const MAX_LOG_ENTRIES = 10;

function getComponentName(element: ReactNode): string {
    if (typeof element === 'object' && element !== null && 'type' in element) {
        const elementType = (element as { type: { name?: string; displayName?: string } }).type;
        return elementType?.displayName || elementType?.name || 'Unknown';
    }
    return 'Unknown';
}

function saveErrorToLocalStorage(entry: ErrorLogEntry): void {
    try {
        const existingLog = localStorage.getItem(ERROR_LOG_KEY);
        const log: ErrorLogEntry[] = existingLog ? JSON.parse(existingLog) : [];
        log.unshift(entry);
        const trimmedLog = log.slice(0, MAX_LOG_ENTRIES);
        localStorage.setItem(ERROR_LOG_KEY, JSON.stringify(trimmedLog));
    } catch {
        // localStorage unavailable
    }
}

export function getErrorLog(): ErrorLogEntry[] {
    try {
        const log = localStorage.getItem(ERROR_LOG_KEY);
        return log ? JSON.parse(log) : [];
    } catch {
        return [];
    }
}

export function clearErrorLog(): void {
    try {
        localStorage.removeItem(ERROR_LOG_KEY);
    } catch {
        // localStorage unavailable
    }
}

export default class ErrorBoundary extends Component<Props, State> {
    state: State = {
        error: null,
        timestamp: null,
        componentStack: undefined,
    };

    static getDerivedStateFromError(error: Error): State {
        return {
            error,
            timestamp: Date.now(),
            componentStack: error.stack || undefined,
        };
    }

    componentDidCatch(error: Error, info: ErrorInfo): void {
        const entry: ErrorLogEntry = {
            message: error.message,
            timestamp: Date.now(),
            stack: info.componentStack ?? undefined,
        };

        saveErrorToLocalStorage(entry);

        console.group('[app:error-boundary]');
        console.error('Error:', error.message);
        console.error('Timestamp:', new Date().toISOString());
        console.error('Component Stack:', info.componentStack);
        console.groupEnd();
    }

    handleReload = (): void => {
        this.setState({ error: null, timestamp: null, componentStack: undefined });
        window.location.reload();
    };

    handleGoBack = (): void => {
        this.setState({ error: null, timestamp: null, componentStack: undefined });
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = '/';
        }
    };

    render(): ReactNode {
        if (this.state.error) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
                    <div className="w-full max-w-lg rounded-lg border border-red-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-2">
                            <svg
                                className="h-5 w-5 text-red-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                            <h1 className="text-lg font-semibold text-gray-900">Halaman gagal dimuat</h1>
                        </div>
                        <p className="mt-3 text-sm text-gray-600">
                            Terjadi error tak terduga saat merender halaman.
                            Detail error sudah dicatat di console browser.
                        </p>

                        <div className="mt-4 space-y-2">
                            <div className="rounded-md bg-red-50 p-3">
                                <p className="text-xs font-medium text-red-800">
                                    Pesan Error
                                </p>
                                <p className="mt-1 text-sm text-red-700 break-words">
                                    {this.state.error.message}
                                </p>
                            </div>

                            {this.state.timestamp && (
                                <div className="rounded-md bg-gray-50 p-3">
                                    <p className="text-xs font-medium text-gray-500">
                                        Waktu Error
                                    </p>
                                    <p className="mt-1 text-sm text-gray-600">
                                        {new Date(this.state.timestamp).toLocaleString('id-ID')}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={this.handleGoBack}
                                className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Kembali
                            </button>
                            <button
                                type="button"
                                onClick={this.handleReload}
                                className="flex-1 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                            >
                                Muat ulang
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}