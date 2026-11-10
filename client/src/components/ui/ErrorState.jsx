const ErrorState = ({
  title = "Something went wrong",
  message = "We couldn't load this content. Please try again.",
  onRetry,
  className = "",
}) => (
  <div
    role="alert"
    className={`flex flex-col items-center justify-center text-center gap-3 py-16 px-6 bg-white border border-red-100 rounded-lg ${className}`}
  >
    <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-2xl font-bold">
      !
    </div>
    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    <p className="text-sm text-gray-500 max-w-sm">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="mt-2 px-6 py-2.5 bg-primary hover:bg-primary-dull text-white text-sm font-medium rounded-lg transition cursor-pointer"
      >
        Try again
      </button>
    )}
  </div>
);

export default ErrorState;
