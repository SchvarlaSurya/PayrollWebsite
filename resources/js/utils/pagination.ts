import type { PaginatedData, PaginationLink, PaginationMeta } from '@/types';

export type LaravelPaginator<T> = {
    data?: T[];
    links?: PaginationLink[];
    current_page?: number;
    last_page?: number;
    per_page?: number;
    total?: number;
    meta?: Partial<PaginationMeta>;
};

const defaultMeta: PaginationMeta = {
    current_page: 1,
    last_page: 1,
    per_page: 0,
    total: 0,
};

export function normalizePagination<T>(pagination?: LaravelPaginator<T> | null): PaginatedData<T> {
    const data = Array.isArray(pagination?.data) ? pagination.data : [];
    const meta = pagination?.meta ?? {};

    return {
        data,
        links: Array.isArray(pagination?.links) ? pagination.links : [],
        meta: {
            current_page: meta.current_page ?? pagination?.current_page ?? defaultMeta.current_page,
            last_page: meta.last_page ?? pagination?.last_page ?? defaultMeta.last_page,
            per_page: meta.per_page ?? pagination?.per_page ?? defaultMeta.per_page,
            total: meta.total ?? pagination?.total ?? data.length,
        },
    };
}

// Safe getter functions to prevent crashes
export function getPaginationMeta(pagination?: PaginatedData<unknown> | null): PaginationMeta {
    return pagination?.meta ?? defaultMeta;
}

export function getLastPage(pagination?: PaginatedData<unknown> | null): number {
    return pagination?.meta?.last_page ?? defaultMeta.last_page;
}

export function getCurrentPage(pagination?: PaginatedData<unknown> | null): number {
    return pagination?.meta?.current_page ?? defaultMeta.current_page;
}

export function getPaginationLinks(pagination?: PaginatedData<unknown> | null): PaginationLink[] {
    return pagination?.links ?? [];
}

export function hasPaginationData(pagination?: PaginatedData<unknown> | null): boolean {
    if (!pagination) return false;
    return Array.isArray(pagination.data) && pagination.data.length > 0;
}

export function isPaginationLoading(pagination?: PaginatedData<unknown> | null): boolean {
    if (!pagination) return true;
    return pagination.meta === undefined || pagination.data === undefined;
}