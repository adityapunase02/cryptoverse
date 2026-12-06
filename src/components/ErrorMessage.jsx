const ErrorMessage = ({ message, onRetry }) => (
  <div className="mt-8 rounded border border-red-200 bg-red-50 p-4 text-red-700">
    <p>{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="mt-3 rounded bg-gray-800 px-4 py-1.5 text-sm text-white hover:bg-gray-700"
      >
        Retry
      </button>
    )}
  </div>
);

export default ErrorMessage;
