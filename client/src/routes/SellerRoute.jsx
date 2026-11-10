import { Navigate, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import PageLoader from "../components/PageLoader";
import SellerLayout from "../pages/seller/SellerLayout";

const SellerRoute = () => {
  const { isSeller, isSellerLoading } = useAppContext();
  const location = useLocation();

  if (isSellerLoading) return <PageLoader />;

  if (!isSeller) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return <SellerLayout />;
};

export default SellerRoute;
