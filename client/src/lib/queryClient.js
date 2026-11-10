import { QueryClient, QueryCache } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Something went wrong";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      // لو في داتا قديمة معروضة، يبقى الـ refetch في الخلفية هو اللي فشل
      // فنظهر toast. لو مفيش داتا، الصفحة نفسها هتعرض ErrorState.
      if (query.state.data !== undefined) {
        toast.error(getErrorMessage(error));
      }
    },
  }),
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        const status = error?.response?.status;
        // ما تعيدش المحاولة لأخطاء الـ 4xx (401, 404, ...)
        if (status >= 400 && status < 500) return false;
        return failureCount < 2;
      },
    },
  },
});
