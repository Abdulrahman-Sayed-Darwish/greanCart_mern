import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [productsLoading, setProductsLoading] = useState(true);

  // fetch seller status / admin@example.com
  const [isSellerLoading, setIsSellerLoading] = useState(true);
  // fetch seller status
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get("/api/seller/is-auth");
      setIsSeller(data.success);
    } catch (error) {
      setIsSeller(false);
    } finally {
      setIsSellerLoading(false);
    }
  };
  // fetch user auth status , userData and CartItems
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");
      if (data.success) {
        setUser(data.userData);
        setCartItems(data.userData.cartItems);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    }
  };
  //   fetch all products
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setProductsLoading(false);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
    fetchSeller();
    fetchUser();
  }, []);
  useEffect(() => {
    if (!user) return;

    const timer = setTimeout(async () => {
      try {
        await axios.post("/api/cart/update", { cartItems });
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
      setUser,
      isSeller,
      setIsSeller,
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
      axios,
      isSellerLoading,
      fetchProducts,
      productsLoading,
      fetchUser,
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
