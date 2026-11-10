import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getProducts, addProduct, changeStock } from "../api/products.api";
import { getErrorMessage } from "../api/axios";

export const productKeys = { all: ["products"] };
//get all products
export const useProducts = () =>
  useQuery({
    queryKey: productKeys.all,
    queryFn: getProducts,
  });

// add product
export const useAddProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addProduct,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

//  change a stock
export const useChangeStock = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeStock,

    onMutate: async ({ id, inStock }) => {
      await queryClient.cancelQueries({ queryKey: productKeys.all });

      const previousProducts = queryClient.getQueryData(productKeys.all);

      queryClient.setQueryData(productKeys.all, (old) =>
        old?.map((product) =>
          product._id === id ? { ...product, inStock } : product,
        ),
      );

      return { previousProducts };
    },

    onError: (error, _variables, context) => {
      if (context?.previousProducts) {
        queryClient.setQueryData(productKeys.all, context.previousProducts);
      }
      toast.error(getErrorMessage(error));
    },

    onSuccess: (data) => {
      toast.success(data.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
};
