import React from 'react';
import './Pagination.css';

const Pagination = ({ page, totalRecipes, limit, setPage }) => {
  const totalPages = Math.ceil(totalRecipes / limit);

  const handlePrevious = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div className="pagination">
      <button onClick={handlePrevious} disabled={page === 1}>
        Anterior
      </button>
      <span>
        Página {page} de {totalPages}
      </span>
      <button onClick={handleNext} disabled={page === totalPages}>
        Próxima
      </button>
    </div>
  );
};

export default Pagination;
