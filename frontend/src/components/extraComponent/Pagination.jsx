import React from "react";

export default function Pagination({ pageNo, setPageNo, totalPosts }) {
  // Always show current page, one before and one after (if available)
  let start = Math.max(1, pageNo - 1);
  let end = Math.min(totalPosts, pageNo + 1);

  // Ensure always 3 numbers if possible
  if (pageNo === 1 && totalPosts >= 3) {
    end = 3;
  } else if (pageNo === totalPosts && totalPosts >= 3) {
    start = totalPosts - 2; 
  }

  const paginationArr = [];
  for (let i = start; i <= end; i++) {
    paginationArr.push(i);
  }

  const handleNext = () => {
    if (pageNo < totalPosts) {
      setPageNo(pageNo + 1);
    }
  };

  const handlePrev = () => {
    if (pageNo > 1) {
      setPageNo(pageNo - 1);
    }
  };

  return (
    <div className="d-flex justify-ycontent-center">
      <ul className="pagination">
        {/* Prev Button */}
        {pageNo > 1 && (
          <li className="page-item">
            <button onClick={handlePrev} className="page-link animate-btn">
              &laquo;
            </button>
          </li>
        )}

        {/* Page Numbers */}
        {paginationArr.map((value) => (
          <li
            key={value}
            className={`page-item ${value === pageNo ? "active" : ""}`}
          >
            <button
              onClick={() => setPageNo(value)}
              className="page-link animate-btn"
            >
              {value}
            </button>
          </li>
        ))}

        {/* Next Button */}
        {pageNo < totalPosts && (
          <li className="page-item">
            <button onClick={handleNext} className="page-link animate-btn">
              &raquo;
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}
