import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

export const getErrorMessage = (error) =>
  error.response?.data?.message || error.message;

// ---- 401 handling ----
let onUnauthorized = null;

// بيتسجل مرة واحدة من AppContext
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

// الـ endpoints اللي الـ 401 فيها طبيعي (غلط في الباسورد، أو check الـ session)
const SKIP_401 = [
  "/api/user/login",
  "/api/user/register",
  "/api/user/is-auth",
  "/api/seller/login",
  "/api/seller/is-auth",
];

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url ?? "";
    const shouldSkip = SKIP_401.some((path) => url.includes(path));

    if (status === 401 && !shouldSkip) {
      onUnauthorized?.(url);
      localStorage.removeItem("hasSession");
    }

    return Promise.reject(error);
  },
);

export default api;
