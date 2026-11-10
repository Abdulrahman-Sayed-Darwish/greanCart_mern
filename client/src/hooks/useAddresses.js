import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getAddresses, addAddress } from "../api/address.api";
import { getErrorMessage } from "../api/axios";
import { useUser } from "./useAuth";

export const addressKeys = { all: ["addresses"] };

export const useAddresses = () => {
  const { data: user } = useUser();
  return useQuery({
    queryKey: addressKeys.all,
    queryFn: getAddresses,
    enabled: !!user, // don't send this request if no user logedin
  });
};

export const useAddAddress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addAddress,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
