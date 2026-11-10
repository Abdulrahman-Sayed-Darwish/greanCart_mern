import { Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./components/Login";
import ErrorBoundary from "./components/ErrorBoundary";
import PageLoader from "./components/PageLoader";
import UserRoute from "./routes/UserRoute";
import SellerRoute from "./routes/SellerRoute";
import { useAppContext } from "./context/AppContext";

import ProductDetailsSkeleton from "./components/skeletons/ProductDetailsSkeleton";
import ProductListSkeleton from "./components/skeletons/ProductListSkeleton";
import SellerOrdersSkeleton from "./components/skeletons/SellerOrdersSkeleton";
import PageTransition from "./components/ui/PageTransition";
import { AnimatePresence } from "framer-motion";
const Loading = lazy(() => import("./components/Loading"));

// Pages (lazy)
const Home = lazy(() => import("./pages/Home"));
const AllProducts = lazy(() => import("./pages/AllProducts"));
const ProductCategory = lazy(() => import("./pages/ProductCategory"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Cart = lazy(() => import("./pages/Cart"));
const AddAddress = lazy(() => import("./pages/AddAddress"));
const MyOrders = lazy(() => import("./pages/MyOrders"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
// Seller pages (lazy)
const AddProduct = lazy(() => import("./pages/seller/AddProduct"));
const ProductList = lazy(() => import("./pages/seller/ProductList"));
const Orders = lazy(() => import("./pages/seller/Orders"));

const page = (Component, fallback = <PageLoader />) => (
  <Suspense fallback={fallback}>
    <Component />
  </Suspense>
);

function App() {
  const { pathname } = useLocation();
  const isSellerPath = pathname.includes("seller");
  const { showUserLogin } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster />
      {!isSellerPath && <Navbar />}
      <AnimatePresence>{showUserLogin && <Login />}</AnimatePresence>

      <main
        className={`flex-1 ${isSellerPath ? "" : "px-6 md:px-16 lg:px-2 xl:px-32"}`}
      >
        <ErrorBoundary key={pathname}>
          <PageTransition key={pathname}>
            <Routes>
              {/* Public */}
              <Route path="/" element={page(Home)} />
              <Route path="/loader" element={page(Loading)} />
              <Route path="/contact" element={page(Contact)} />
              <Route path="/products" element={page(AllProducts)} />
              <Route
                path="/products/:category"
                element={page(ProductCategory)}
              />
              <Route
                path="/products/:category/:id"
                element={page(ProductDetails, <ProductDetailsSkeleton />)}
              />
              <Route path="/cart" element={page(Cart)} />

              {/* User only */}
              <Route element={<UserRoute />}>
                <Route path="/my-orders" element={page(MyOrders)} />
                <Route path="/add-address" element={page(AddAddress)} />
              </Route>

              {/* Seller (login أو layout حسب isSeller) */}
              <Route path="/seller" element={<SellerRoute />}>
                <Route index element={page(AddProduct)} />
                <Route
                  path="product-list"
                  element={page(ProductList, <ProductListSkeleton />)}
                />
                <Route
                  path="orders"
                  element={page(Orders, <SellerOrdersSkeleton />)}
                />
              </Route>

              <Route path="*" element={page(NotFound)} />
            </Routes>
          </PageTransition>
        </ErrorBoundary>
      </main>

      {!isSellerPath && <Footer />}
    </div>
  );
}

export default App;
