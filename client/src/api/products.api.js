import api from "./axios";

export const getProducts = async () => {
  const { data } = await api.get("/api/product/list");
  if (!data.success) throw new Error(data.message);
  return data.products;
};

export const addProduct = async (formData) => {
  const { data } = await api.post("/api/product/add", formData);
  if (!data.success) throw new Error(data.message);
  return data;
};

export const changeStock = async ({ id, inStock }) => {
  const { data } = await api.post("/api/product/stock", { id, inStock });
  if (!data.success) throw new Error(data.message);
  return data;
};
