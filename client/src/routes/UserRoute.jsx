// src/routes/UserRoute.jsx
import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import PageLoader from "../components/PageLoader";

const UserRoute = () => {
  const { user, userLoading, setShowUserLogin } = useAppContext();
  const location = useLocation();

  useEffect(() => {
    if (!userLoading && !user) setShowUserLogin(true);
  }, [user, userLoading, setShowUserLogin]);

  if (userLoading) return <PageLoader />;
  if (!user) return <Navigate to="/" replace state={{ from: location }} />;

  return <Outlet />;
};

export default UserRoute;
