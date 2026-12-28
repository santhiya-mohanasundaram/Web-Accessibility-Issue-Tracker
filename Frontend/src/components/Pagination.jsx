export function Pagination({ currentPage, totalItems, pageSize = 5, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems === 0) return null;

  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, totalItems);

  return (
    <nav className="pagination-bar" aria-label="Table pagination">
      <span>
        Showing {start}–{end} of {totalItems}
      </span>
      <div className="pagination-controls">
        <button
          type="button"
          className="page-btn"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            className={`page-btn ${safePage === pageNum ? 'active' : ''}`}
            onClick={() => onPageChange(pageNum)}
            aria-current={safePage === pageNum ? 'page' : undefined}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          className="page-btn"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
        >
          Next
        </button>
      </div>
    </nav>
  );
}
