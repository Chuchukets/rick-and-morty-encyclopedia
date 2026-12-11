window.Pagination = function Pagination({ page, pages, onPageChange }) {
  if (!pages || pages < 2) return null;

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        Назад
      </button>
      <span>Сторінка {page} з {pages}</span>
      <button disabled={page === pages} onClick={() => onPageChange(page + 1)}>
        Далі
      </button>
    </div>
  );
};
