import React from "react";

interface Props {
  total: number;
  perPage: number;
  page: number;
  setPage: (p: number) => void;
}

const Pagination: React.FC<Props> = ({ total, perPage, page, setPage }) => {
  const totalPages = Math.ceil(total / perPage);
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page-1)}>Prev</button>
      <span> {page} / {totalPages} </span>
      <button disabled={page === totalPages} onClick={() => setPage(page+1)}>Next</button>
    </div>
  );
};

export default Pagination;
