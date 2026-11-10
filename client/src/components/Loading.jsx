import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { authKeys } from "../hooks/useAuth";
import { getCurrentUser } from "../api/auth.api";
import { useQueryClient } from "@tanstack/react-query";

const Loading = () => {
  const queryClient = useQueryClient();
  const { navigate, setCartItems } = useAppContext();
  const [searchParams] = useSearchParams();
  const next = searchParams.get("next"); // "my-orders"

  useEffect(() => {
    const timer = setTimeout(async () => {
      const fresh = await queryClient.fetchQuery({
        queryKey: authKeys.user,
        queryFn: getCurrentUser,
        staleTime: 0,
      });
      setCartItems(fresh?.cartItems || {});
      queryClient.invalidateQueries({ queryKey: ["orders", "mine"] });
      navigate(`/${next || ""}`);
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
