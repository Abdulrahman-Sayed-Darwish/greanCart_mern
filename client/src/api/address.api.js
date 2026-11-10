import api from "./axios";

export const getAddresses = async () => {
  const { data } = await api.get("/api/address/get");
  if (!data.success) throw new Error(data.message);
  return data.addresses;
};

export const addAddress = async (address) => {
  const { data } = await api.post("/api/address/add", { address });
  if (!data.success) throw new Error(data.message);
  return data;
};
