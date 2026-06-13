/**
 * PaginationControl.jsx — Page Navigation with URL Sync
 * -----------------------------------------------------
 * Uses React Bootstrap Pagination for accessible page controls.
 * Page number is stored in the URL as ?page=2 so users can bookmark/share links.
 *
 * useSearchParams + navigate keep React Router and the address bar in sync.
 * When page changes, we scroll to top for better UX.
 */
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Pagination } from 'react-bootstrap';

const ITEMS_PER_PAGE = 10;

export default function PaginationControl({
  currentPage,
  totalItems,
  itemsPerPage = ITEMS_PER_PAGE,
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) {
    return null;
  }

  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams);
    if (page === 1) {
      params.delete('page');
    } else {
      params.set('page', page.toString());
    }
    navigate({ search: params.toString() }, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /** Show a sliding window of up to 5 page numbers around current page */
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <Pagination className="justify-content-center mt-4" aria-label="Recipe pagination">
      <Pagination.First
        onClick={() => handlePageChange(1)}
        disabled={currentPage === 1}
        aria-label="Go to first page"
      />
      <Pagination.Prev
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
      />

      {pageNumbers[0] > 1 && (
        <>
          <Pagination.Item onClick={() => handlePageChange(1)}>1</Pagination.Item>
          {pageNumbers[0] > 2 && <Pagination.Ellipsis disabled />}
        </>
      )}

      {pageNumbers.map((pageNum) => (
        <Pagination.Item
          key={pageNum}
          active={pageNum === currentPage}
          onClick={() => handlePageChange(pageNum)}
        >
          {pageNum}
        </Pagination.Item>
      ))}

      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <>
          {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
            <Pagination.Ellipsis disabled />
          )}
          <Pagination.Item onClick={() => handlePageChange(totalPages)}>
            {totalPages}
          </Pagination.Item>
        </>
      )}

      <Pagination.Next
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Go to next page"
      />
      <Pagination.Last
        onClick={() => handlePageChange(totalPages)}
        disabled={currentPage === totalPages}
        aria-label="Go to last page"
      />
    </Pagination>
  );
}
