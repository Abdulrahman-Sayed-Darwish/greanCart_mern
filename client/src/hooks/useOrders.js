import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getMyOrders,
  getSellerOrders,
  placeOrderCOD,
  placeOrderStripe,
} from "../api/orders.api";
import { getErrorMessage } from "../api/axios";
import { useUser, useSeller } from "./useAuth";

export const orderKeys = {
  mine: ["orders", "mine"],
  seller: ["orders", "seller"],
  sellerPage: (page, limit) => ["orders", "seller", page, limit],
};

export const useMyOrders = () => {
  const { data: user } = useUser();
  return useQuery({
    queryKey: orderKeys.mine,
    queryFn: getMyOrders,
    enabled: !!user,
  });
};

export const useSellerOrders = (page = 1, limit = 5) => {
  const { data: isSeller } = useSeller();
  return useQuery({
    queryKey: orderKeys.sellerPage(page, limit),
    queryFn: () => getSellerOrders({ page, limit }),
    enabled: !!isSeller,
    placeholderData: keepPreviousData,
  });
};

export const usePlaceOrderCOD = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: placeOrderCOD,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: orderKeys.mine });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const usePlaceOrderStripe = () =>
  useMutation({
    mutationFn: placeOrderStripe,
    onSuccess: (data) => {
      window.location.href = data.url; // تحويل لصفحة Stripe، من غير ما نفضّي الكارت
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
