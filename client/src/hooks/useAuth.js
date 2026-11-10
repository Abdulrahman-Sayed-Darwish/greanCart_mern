import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getCurrentUser,
  loginUser,
  registerUser,
  logoutUser,
  getSellerStatus,
  loginSeller,
  logoutSeller,
} from "../api/auth.api";
import { getErrorMessage } from "../api/axios";

export const authKeys = {
  user: ["user"],
  seller: ["seller"],
};

// ===== Queries =====
export const useUser = () =>
  useQuery({
    queryKey: authKeys.user,
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

export const useSeller = () =>
  useQuery({ queryKey: authKeys.seller, queryFn: getSellerStatus });

// ===== User mutations =====
const useAuthSuccess = () => {
  const queryClient = useQueryClient();
  return (data) => {
    toast.success(data.message);
    if (data.user) {
      queryClient.setQueryData(authKeys.user, data.user);
      localStorage.setItem("hasSession", "1");
    } else {
      queryClient.invalidateQueries({ queryKey: authKeys.user });
    }
  };
};

export const useLogin = () => {
  const onSuccess = useAuthSuccess();
  return useMutation({
    mutationFn: loginUser,
    onSuccess,
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useRegister = () => {
  const onSuccess = useAuthSuccess();
  return useMutation({
    mutationFn: registerUser,
    onSuccess,
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutUser,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.setQueryData(authKeys.user, null);
      queryClient.removeQueries({ queryKey: ["addresses"] });
      queryClient.removeQueries({ queryKey: ["orders", "mine"] });
      localStorage.removeItem("hasSession");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

// ===== Seller mutations =====
export const useSellerLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: loginSeller,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.setQueryData(authKeys.seller, true);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useSellerLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutSeller,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.setQueryData(authKeys.seller, false);
      queryClient.removeQueries({ queryKey: ["orders", "seller"] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
