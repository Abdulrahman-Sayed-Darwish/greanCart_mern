import { useAppContext } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const NotFound = () => {
  const { navigate } = useAppContext();
  useDocumentTitle("Page not found");
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-4 px-6">
      <p className="text-7xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-semibold text-gray-800">Page not found</h1>
      <p className="text-gray-500 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-2 px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-lg transition cursor-pointer"
      >
        Back to home
      </button>
    </div>
  );
};

export default NotFound;
