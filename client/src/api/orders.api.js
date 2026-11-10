import api from "./axios";

export const getMyOrders = async () => {
  const { data } = await api.get("/api/order/user");
  if (!data.success) throw new Error(data.message);
  return data.orders;
};

export const getSellerOrders = async ({ page = 1, limit = 10 } = {}) => {
  const { data } = await api.get("/api/order/seller", {
    params: { page, limit },
  });
  if (!data.success) throw new Error(data.message);
  return data;
};

export const placeOrderCOD = async (payload) => {
  const { data } = await api.post("/api/order/cod", payload);
  if (!data.success) throw new Error(data.message);
  return data;
};

export const placeOrderStripe = async (payload) => {
  const { data } = await api.post("/api/order/stripe", payload);
  if (!data.success) throw new Error(data.message);
  return data; // فيه url
};
