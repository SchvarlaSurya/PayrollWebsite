import { useMemo } from 'react';
import { normalizePagination, type LaravelPaginator } from '@/utils/pagination';
import type { PaginatedData } from '@/types';

/**
 * Hook for safe pagination handling.
 * Prevents "Cannot read properties of undefined" errors by normalizing
 * pagination data and providing safe defaults.
 *
 * @param pagination - Raw pagination data from Inertia props
 * @returns Safe normalized pagination data
 */
export function usePaginatedData<T>(
    pagination?: LaravelPaginator<T> | PaginatedData<T> | null
): PaginatedData<T> {
    return useMemo(() => {
        // Always normalize to ensure safe defaults
        return normalizePagination(pagination);
    }, [pagination]);
}