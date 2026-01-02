import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface AppPaginationProps {
  currentPage: number; // current active page
  onPageChange: (page: number) => void; // callback when page changes
  totalPages?: number; // optional total pages (from backend)
  totalItems?: number; // optional total items (used to calculate pages if totalPages not provided)
  itemsPerPage?: number; // items per page (default 10)
}

export function AppPagination({
  currentPage,
  onPageChange,
  totalPages,
  totalItems = 0,
  itemsPerPage = 10,
}: AppPaginationProps) {
  // Calculate total pages if not provided
  const calculatedPages = totalPages || Math.ceil(totalItems / itemsPerPage) || 1;

  // Generate page numbers to display
  const pagesToShow = (): number[] => {
    const pages: number[] = [];

    if (calculatedPages <= 5) {
      // Show all pages if total is <= 5
      for (let i = 1; i <= calculatedPages; i++) pages.push(i);
    } else {
      // Always show first page
      pages.push(1);

      // Show ellipsis if currentPage > 3
      if (currentPage > 3) pages.push(-1);

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(calculatedPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      // Show ellipsis if currentPage is far from last
      if (currentPage < calculatedPages - 2) pages.push(-1);

      // Always show last page
      pages.push(calculatedPages);
    }

    return pages;
  };

  return (
    <Pagination>
      <PaginationContent>
        {/* Previous Button */}
        <PaginationItem>
          <PaginationPrevious
            href="#"
            className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
            onClick={(e) => {
              e.preventDefault();
              if (currentPage > 1) onPageChange(currentPage - 1);
            }}
          />
        </PaginationItem>

        {/* Page Numbers */}
        {pagesToShow().map((page, index) => (
          <PaginationItem key={index}>
            {page === -1 ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href="#"
                isActive={page === currentPage}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(page);
                }}
              >
                {page}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        {/* Next Button */}
        <PaginationItem>
          <PaginationNext
            href="#"
            className={currentPage === calculatedPages ? "pointer-events-none opacity-50" : ""}
            onClick={(e) => {
              e.preventDefault();
              if (currentPage < calculatedPages) onPageChange(currentPage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
