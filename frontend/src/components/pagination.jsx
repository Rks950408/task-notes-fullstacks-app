import React from "react";

export const Pagination = ({ total, limit, offset, onPrev, onNext }) => {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.max(Math.ceil(total / limit), 1);

  return (
    <div className="pagination">
      <button
        type="button"
        className="secondary-btn"
        onClick={onPrev}
        disabled={offset === 0}
      >
        Previous
      </button>
      <span className="page-info">
        Page {currentPage} of {totalPages} ({total} tasks)
      </span>
      <button
        type="button"
        className="secondary-btn"
        onClick={onNext}
        disabled={offset + limit >= total}
      >
        Next
      </button>
    </div>
  );
};

