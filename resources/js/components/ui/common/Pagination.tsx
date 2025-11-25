import React from 'react';

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  lastPage,
  onPageChange,
  hasNextPage,
  hasPrevPage,
}) => {
  return (
    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPrevPage}
        className="px-4 py-2 rounded border bg-gray-50 hover:bg-gray-100 disabled:opacity-50"
      >
        ← Previous
      </button>

      <div className="text-sm text-gray-600">
        Page <span className="font-semibold">{currentPage}</span> of{' '}
        <span className="font-semibold">{lastPage}</span>
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNextPage}
        className="px-4 py-2 rounded border bg-gray-50 hover:bg-gray-100 disabled:opacity-50"
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;
