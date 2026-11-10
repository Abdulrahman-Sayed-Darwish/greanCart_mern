import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useAppContext } from "../context/AppContext";
import { authKeys } from "../hooks/useAuth";

const Loading = () => {
  const queryClient = useQueryClient();
  const { navigate, setCartItems } = useAppContext();
  const [searchParams] = useSearchParams();
  const next = searchParams.get("next");

  useEffect(() => {
    setCartItems({});

    const timer = setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: authKeys.user });
      queryClient.invalidateQueries({ queryKey: ["orders", "mine"] });
      navigate(`/${next || "my-orders"}`);
    }, 3000);

    return () => clearTimeout(timer);
  }, [next, navigate, queryClient, setCartItems]);

  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full">
      <div className="w-12 h-12 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin" />
    </div>
  );
};

export default Loading;
