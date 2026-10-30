import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const Loading = () => {
  const { navigate, fetchUser } = useAppContext();
  const [searchParams] = useSearchParams();
  const next = searchParams.get("next"); // "my-orders"

  useEffect(() => {
    const timer = setTimeout(async () => {
      await fetchUser(); // يجيب الكارت المحدّث (الفاضي) من الباك
      navigate(`/${next || ""}`); // /my-orders
    }, 3000);

    return () => clearTimeout(timer);
  }, [next]);

  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default Loading;
