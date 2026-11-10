import api from "./axios";

// ===== User =====
export const getCurrentUser = async () => {
  try {
    const { data } = await api.get("/api/user/is-auth");
    if (data.success && data.userData) {
      localStorage.setItem("hasSession", "1");
      return data.userData;
    }
  } catch (error) {
    if (error.response?.status !== 401) throw error;
  }
  localStorage.removeItem("hasSession");
  return null;
};

export const loginUser = async (body) => {
  const { data } = await api.post("/api/user/login", body);
  if (!data.success) throw new Error(data.message);
  return data;
};

export const registerUser = async (body) => {
  const { data } = await api.post("/api/user/register", body);
  if (!data.success) throw new Error(data.message);
  return data;
};

export const logoutUser = async () => {
  const { data } = await api.post("/api/user/logout");
  if (!data.success) throw new Error(data.message);
  return data;
};

// ===== Seller =====
export const getSellerStatus = async () => {
  try {
    const { data } = await api.get("/api/seller/is-auth");
    return Boolean(data.success);
  } catch (error) {
    if (error.response?.status === 401) return false;
    throw error;
  }
};

export const loginSeller = async (body) => {
  const { data } = await api.post("/api/seller/login", body);
  if (!data.success) throw new Error(data.message);
  return data;
};

export const logoutSeller = async () => {
  const { data } = await api.post("/api/seller/logout");
  if (!data.success) throw new Error(data.message);
  return data;
};
