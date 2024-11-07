import React from 'react';
import { useSearch } from '~/context/SearchContext';
import type { Condition } from '~/types';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

// クエリパラメーターを生成
const generateQueryParams = (conditions: Condition) => {
  const params = new URLSearchParams();
  Object.keys(conditions).forEach((key) => {
    const value = conditions[key as keyof Condition];
    if (value.length > 0) {
      params.append(key, value.join(','));
    }
  });
  return params.toString();
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages }) => {
  const { conditions: selectedConditions, initialState } = useSearch();

  const conditionQueryParams =
    JSON.stringify(selectedConditions) === JSON.stringify(initialState)
      ? ''
      : `&${generateQueryParams(selectedConditions)}`;
  const createPageLinks = () => {
    const pages = [];
    const maxPagesToShow = 4; // 4ページ以上だったら「...」で省略する

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <li key={i}>
            {i === currentPage ? (
              <span aria-current="page" className="page-numbers current">
                {i}
              </span>
            ) : (
              <a
                className="page-numbers"
                href={`/list?page=${i}${conditionQueryParams}`}
              >
                {i}
              </a>
            )}
          </li>
        );
      }
    } else {
      for (let i = 1; i <= maxPagesToShow - 1; i++) {
        pages.push(
          <li key={i}>
            {i === currentPage ? (
              <span aria-current="page" className="page-numbers current">
                {i}
              </span>
            ) : (
              <a
                className="page-numbers"
                href={`/list?page=${i}${conditionQueryParams}`}
              >
                {i}
              </a>
            )}
          </li>
        );
      }
      pages.push(<li key="ellipsis">…</li>);
      pages.push(
        <li key={totalPages}>
          {totalPages === currentPage ? (
            <span aria-current="page" className="page-numbers current">
              {totalPages}
            </span>
          ) : (
            <a
              className="page-numbers"
              href={`/list?page=${totalPages}${conditionQueryParams}`}
            >
              {totalPages}
            </a>
          )}
        </li>
      );
    }

    return pages;
  };

  return (
    <nav className="pagination" aria-label="検索結果ページネーション">
      <ul>
        <li>
          <a
            className="prev"
            href={`/list?page=${currentPage - 1}${conditionQueryParams}`}
            aria-disabled={currentPage === 1}
          >
            <div className="">
              <svg className="">
                <use xlinkHref="/symbol-defs.svg#icon-chevron-left"></use>
              </svg>
            </div>
            <span className="">前へ</span>
          </a>
        </li>
        {createPageLinks()}
        <li>
          <a
            className="next"
            href={`/list?page=${currentPage + 1}${conditionQueryParams}`}
            aria-disabled={currentPage === totalPages}
          >
            <span className="">次へ</span>
            <div className="">
              <svg className="">
                <use xlinkHref="/symbol-defs.svg#icon-chevron-right"></use>
              </svg>
            </div>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
