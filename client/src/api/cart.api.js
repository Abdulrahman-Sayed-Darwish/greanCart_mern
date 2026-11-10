import api from "./axios";

export const updateCart = async (cartItems) => {
  const { data } = await api.post("/api/cart/update", { cartItems });
  if (!data.success) throw new Error(data.message);
  return data;
};
