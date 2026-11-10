import { Suspense, lazy } from "react";
import { useAppContext } from "../context/AppContext";
import PageLoader from "../components/PageLoader";

const SellerLayout = lazy(() => import("../pages/seller/SellerLayout"));
const SellerLogin = lazy(() => import("../components/seller/SellerLogin"));

const SellerRoute = () => {
  const { isSeller, isSellerLoading } = useAppContext();

  if (isSellerLoading) return <PageLoader />;

  return (
    <Suspense fallback={<PageLoader />}>
      {isSeller ? <SellerLayout /> : <SellerLogin />}
    </Suspense>
  );
};

export default SellerRoute;
