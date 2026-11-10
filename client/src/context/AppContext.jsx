import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useProducts } from "../hooks/useProducts";
import { authKeys, useSeller, useUser } from "../hooks/useAuth";
import api, { setUnauthorizedHandler } from "../api/axios";
import { useQueryClient } from "@tanstack/react-query";

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext();
const EMPTY = [];

export const AppContextProvider = ({ children }) => {
  const queryClient = useQueryClient();

  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  const { data: user = null, isLoading: userLoading } = useUser();
  const { data: isSeller = false, isLoading: isSellerLoading } = useSeller();

  const [showUserLogin, setShowUserLogin] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  //  products
  const {
    data: products = [],
    isLoading: productsLoading,
    isError: productsError,
    error: productsErrorObj,
    refetch: refetchProducts,
  } = useProducts();

  // fetch seller status / admin@example.com

  // حمّل الكارت من اليوزر أول ما يتسجّل دخول أو يتعمل refresh
  const [cartReady, setCartReady] = useState(false);

  useEffect(() => {
    if (user) {
      setCartItems(user.cartItems || {});
      setCartReady(true);
    } else {
      setCartReady(false);
    }
  }, [user?._id]);

  useEffect(() => {
    if (!user || !cartReady) return;
    const timer = setTimeout(async () => {
      try {
        await api.post("/api/cart/update", { cartItems });
      } catch (error) {
        toast.error(error.response?.data?.message || error.message);
      }
    }, 500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItems, cartReady]);

  useEffect(() => {
    setUnauthorizedHandler((url) => {
      if (url.includes("/api/seller")) {
        queryClient.setQueryData(authKeys.seller, false);
      } else {
        queryClient.setQueryData(authKeys.user, null);
        setCartItems({});
        setShowUserLogin(true);
      }
    });
    return () => setUnauthorizedHandler(null);
  }, [queryClient]);
  // نضّف بيانات اليوزر لما يخرج
  useEffect(() => {
    if (!userLoading && !user) {
      setCartItems({});
      // setAddresses([]);
      // setSelectedAddress(null);
    }
  }, [user, userLoading]);

  useEffect(() => {
    if (!user) return;

    const timer = setTimeout(async () => {
      try {
        await api.post("/api/cart/update", { cartItems });
      } catch (error) {
        toast.error(error.response?.data?.message || error.message);
      }
    }, 500);

    return () => clearTimeout(timer); // لو الكارت اتغيّر قبل الـ 500ms، الغي الطلب القديم
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItems]);
  // add product to cart
  const addToCart = (itemId) => {
    setCartItems((prevCartItems) => {
      let cartData = structuredClone(prevCartItems);
      if (cartData[itemId]) {
        cartData[itemId] += 1;
      } else {
        cartData[itemId] = 1;
      }
      return cartData;
    });
    toast.success("Added to cart");
  };
  // update cart item quantity
  const updateCartItem = (itemId, quantity) => {
    setCartItems((prev) => {
      const cartData = { ...prev };
      if (quantity > 0) cartData[itemId] = quantity;
      else delete cartData[itemId];
      return cartData;
    });
    toast.success(quantity > 0 ? "Cart updated" : "Item removed");
  };

  //    remove product from cart
  const removeFromCart = (itemId) => {
    setCartItems((prevCartItems) => {
      let cartData = structuredClone(prevCartItems);
      delete cartData[itemId];

      return cartData;
    });
    toast.success("Item removed from cart");
  };
  // Get Cart Item Count
  const getCartCount = useMemo(() => {
    return Object.values(cartItems).reduce(
      (acc, quantity) => acc + quantity,
      0,
    );
  }, [cartItems]);

  // Get Cart Total Amount
  const getCartTotalAmount = useMemo(() => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      let itemInfo = products.find((product) => product._id === itemId);
      if (itemInfo && cartItems[itemId] > 0) {
        totalAmount += itemInfo.offerPrice * cartItems[itemId];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  }, [cartItems, products]);

  const value = useMemo(
    () => ({
      navigate,
      user,
      isSeller,
      showUserLogin,
      setShowUserLogin,
      products,
      cartItems,
      setCartItems,
      currency,
      addToCart,
      updateCartItem,
      removeFromCart,
      searchQuery,
      setSearchQuery,
      getCartCount,
      getCartTotalAmount,
      productsError,
      productsErrorObj,
      refetchProducts,
      isSellerLoading,
      productsLoading,
      userLoading,
    }),
    [
      navigate,
      user,
      isSeller,
      showUserLogin,
      products,
      cartItems,
      currency,
      searchQuery,
      getCartCount,
      getCartTotalAmount,
      isSellerLoading,
      productsLoading,
      userLoading,
      productsError,
      productsErrorObj,
      refetchProducts,
    ],
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useAppContext must be used within an AppContextProvider");
  return context;
};
