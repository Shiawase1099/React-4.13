
function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="pagination">
      {Array.from(
        { length: totalPages },
        (_, index) => index + 1,
      ).map((number) => (
        <button
          key={number}
          className={page === number ? 'active' : ''}
          onClick={() => onPageChange(number)}
        >
          {number}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
