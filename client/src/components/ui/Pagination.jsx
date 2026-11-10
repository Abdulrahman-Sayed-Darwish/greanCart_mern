// src/components/ui/Pagination.jsx
const Pagination = ({ page, totalPages, onChange, disabled = false }) => {
  if (totalPages <= 1) return null;

  const btn =
    "px-4 py-2 text-sm border border-gray-300 rounded-lg transition cursor-pointer hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        className={btn}
        disabled={disabled || page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Previous
      </button>
      <span className="text-sm text-gray-600">
        Page <span className="font-semibold text-gray-800">{page}</span> of{" "}
        {totalPages}
      </span>
      <button
        className={btn}
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
