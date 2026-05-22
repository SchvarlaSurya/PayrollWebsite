import { Link } from '@inertiajs/react';
import type { PaginatedData, PaginationLink } from '@/types';
import { getLastPage, getCurrentPage, getPaginationLinks } from '@/utils/pagination';

type Props<T> = {
    pagination: PaginatedData<T>;
};

export default function Pagination<T>({ pagination }: Props<T>) {
    const currentPage = getCurrentPage(pagination);
    const lastPage = getLastPage(pagination);
    const links = getPaginationLinks(pagination);

    if (lastPage <= 1 || links.length === 0) {
        return null;
    }

    return (
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">
                Menampilkan {currentPage} dari {lastPage} halaman
            </div>
            <div className="flex items-center gap-2">
                {links.map((link: PaginationLink, index: number) =>
                    link.url ? (
                        <Link
                            key={`${link.label}-${index}`}
                            href={link.url}
                            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                link.active
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                        </Link>
                    ) : (
                        <span
                            key={`${link.label}-${index}`}
                            className="cursor-not-allowed rounded-lg px-3 py-1.5 text-sm font-medium text-gray-300"
                        >
                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                        </span>
                    ),
                )}
            </div>
        </div>
    );
}