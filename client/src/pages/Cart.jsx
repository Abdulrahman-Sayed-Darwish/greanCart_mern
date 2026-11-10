import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import { useAddresses } from "../hooks/useAddresses";
import { usePlaceOrderCOD, usePlaceOrderStripe } from "../hooks/useOrders";
import {
  CartItemsSkeleton,
  AddressSkeleton,
} from "../components/skeletons/CartSkeleton";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const EMPTY = [];

const Cart = () => {
  const [showAddress, setShowAddress] = useState(false);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  useDocumentTitle("Shopping Cart");

  const {
    products,
    productsLoading,
    currency,
    cartItems,
    setCartItems,
    removeFromCart,
    updateCartItem,
    getCartTotalAmount,
    getCartCount,
    navigate,
    user,
    userLoading,
  } = useAppContext();

  const { data: addressesData, isLoading: addressesLoading } = useAddresses();
  const codOrder = usePlaceOrderCOD();
  const stripeOrder = usePlaceOrderStripe();

  const isPlacing =
    codOrder.isPending || stripeOrder.isPending || stripeOrder.isSuccess;

  const addresses = addressesData ?? EMPTY;
  const selectedAddress =
    addresses.find((a) => a._id === selectedAddressId) ?? addresses[0] ?? null;

  // Reset cart & address when the user logs out
  useEffect(() => {
    if (!userLoading && !user) {
      setCartItems({});
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedAddressId(null);
    }
  }, [user, userLoading, setCartItems]);

  // Cart products (joined with product data)
  const cartProducts = useMemo(() => {
    const result = [];
    for (const key in cartItems) {
      const product = products.find((p) => p._id === key);
      if (product && cartItems[key] > 0) {
        result.push({ ...product, quantity: cartItems[key] });
      }
    }
    return result;
  }, [cartItems, products]);

  // Totals
  const taxAmount = Number((getCartTotalAmount * 0.02).toFixed(2));
  const finalTotalAmount = Number((getCartTotalAmount + taxAmount).toFixed(2));

  const isCartLoading = productsLoading || userLoading;

  const placeOrder = () => {
    if (isPlacing) return;
    if (!selectedAddress) return toast.error("Please select an address");

    const items = Object.keys(cartItems)
      .filter((id) => cartItems[id] > 0)
      .map((product) => ({ product, quantity: cartItems[product] }));

    if (items.length === 0) return toast.error("Your cart is empty");

    const payload = { address: selectedAddress._id, items };

    if (paymentOption === "COD") {
      codOrder.mutate(payload, {
        onSuccess: () => {
          setCartItems({});
          navigate("/my-orders");
        },
      });
    } else {
      stripeOrder.mutate(payload);
    }
  };

  return (
    <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto gap-10">
      {/* Left Side: Cart Products List */}
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Shopping Cart{" "}
          <span className="text-sm text-primary font-normal">
            ({getCartCount} Items)
          </span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3 border-b border-gray-200">
          <p className="text-left">Product Details</p>
          <p className="text-center">Subtotal</p>
          <p className="text-center">Action</p>
        </div>

        {isCartLoading ? (
          <CartItemsSkeleton />
        ) : cartProducts.length === 0 ? (
          <p className="text-gray-500 py-10 text-center text-lg">
            Your cart is empty.
          </p>
        ) : (
          cartProducts.map((product) => (
            <div
              key={product._id}
              className="grid grid-cols-[2fr_1fr_1fr] text-gray-700 items-center text-sm md:text-base font-medium py-4 border-b border-gray-100"
            >
              {/* Product Info */}
              <div className="flex items-center md:gap-6 gap-3">
                <div
                  onClick={() =>
                    navigate(
                      `/products/${product.category.toLowerCase()}/${product._id}`,
                    )
                  }
                  className="cursor-pointer w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50 shrink-0"
                >
                  {product.images?.[0] && (
                    <img
                      className="max-w-full h-full object-cover"
                      src={product.images[0]}
                      alt={product.name}
                    />
                  )}
                </div>
                <div>
                  <p className="hidden md:block font-semibold text-gray-800">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {currency}
                    {product.offerPrice}
                  </p>
                  <div className="font-normal text-gray-500/80 mt-2 text-xs md:text-sm">
                    <p className="mb-1">
                      Weight:{" "}
                      <span className="text-gray-700">
                        {product.weight || "N/A"}
                      </span>
                    </p>
                    <div className="flex items-center gap-2">
                      <span>Qty:</span>
                      <select
                        className="outline-none border border-gray-300 rounded px-2 py-0.5 bg-white cursor-pointer"
                        onChange={(e) =>
                          updateCartItem(product._id, Number(e.target.value))
                        }
                        value={product.quantity}
                      >
                        {Array.from({
                          length: Math.max(9, product.quantity),
                        }).map((_, index) => (
                          <option key={index} value={index + 1}>
                            {index + 1}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtotal */}
              <p className="text-center font-semibold text-gray-800">
                {currency}
                {product.offerPrice * product.quantity}
              </p>

              {/* Remove Action */}
              <button
                className="cursor-pointer mx-auto p-2 hover:bg-red-50 rounded-full transition text-red-500"
                onClick={() => removeFromCart(product._id)}
                title="Remove item"
              >
                <img
                  src={assets.remove_icon}
                  alt="remove_from_cart"
                  className="inline-block w-5 h-5 opacity-70 hover:opacity-100"
                />
              </button>
            </div>
          ))
        )}

        <button
          onClick={() => navigate("/products")}
          className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium hover:text-primary-dull transition"
        >
          <img
            src={assets.arrow_right_icon_colored}
            alt=""
            className="w-4 h-4"
          />
          Continue Shopping
        </button>
      </div>

      {/* Right Side: Order Summary */}
      <div className="max-w-sm w-full bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm h-fit">
        <h2 className="text-xl font-semibold text-gray-800">Order Summary</h2>
        <hr className="border-gray-200 my-4" />

        <div className="mb-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Delivery Address
          </p>

          {addressesLoading ? (
            <AddressSkeleton />
          ) : (
            <div className="relative flex justify-between items-start mt-2 bg-white p-3 rounded-lg border border-gray-200">
              <p className="text-gray-600 text-sm">
                {selectedAddress
                  ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
                  : "No address found"}
              </p>
              <button
                onClick={() => setShowAddress(!showAddress)}
                className="text-primary hover:underline text-sm font-medium cursor-pointer ml-2 shrink-0"
              >
                Change
              </button>

              {showAddress && (
                <div className="absolute top-14 left-0 bg-white border border-gray-200 shadow-lg rounded-lg text-sm w-full z-20 py-2">
                  {addresses.map((address) => (
                    <p
                      key={address._id}
                      onClick={() => {
                        setSelectedAddressId(address._id);
                        setShowAddress(false);
                      }}
                      className="text-gray-600 px-3 py-2 hover:bg-indigo-50 cursor-pointer transition"
                    >
                      {address.street}, {address.city}, {address.state}
                    </p>
                  ))}
                  <p
                    onClick={() => navigate("/add-address")}
                    className="text-primary text-center font-medium cursor-pointer p-2 hover:bg-indigo-50 border-t border-gray-100 mt-1"
                  >
                    + Add new address
                  </p>
                </div>
              )}
            </div>
          )}

          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-5">
            Payment Method
          </p>
          <select
            value={paymentOption}
            onChange={(e) => setPaymentOption(e.target.value)}
            className="w-full border border-gray-200 bg-white px-3 py-2.5 mt-2 rounded-lg text-sm outline-none cursor-pointer"
          >
            <option value="COD">Cash On Delivery</option>
            <option value="Online">Online Payment</option>
          </select>
        </div>

        <hr className="border-gray-200" />

        <div className="text-gray-600 mt-4 space-y-2.5 text-sm">
          <p className="flex justify-between">
            <span>Price</span>
            <span className="font-medium text-gray-800">
              {currency}
              {getCartTotalAmount}
            </span>
          </p>
          <p className="flex justify-between">
            <span>Shipping Fee</span>
            <span className="text-green-600 font-medium">Free</span>
          </p>
          <p className="flex justify-between">
            <span>Tax (2%)</span>
            <span className="font-medium text-gray-800">
              {currency}
              {taxAmount}
            </span>
          </p>
          <div className="border-t border-gray-200 pt-3 mt-3">
            <p className="flex justify-between text-base font-semibold text-gray-900">
              <span>Total Amount:</span>
              <span className="text-primary">
                {currency}
                {finalTotalAmount}
              </span>
            </p>
          </div>
        </div>

        <button
          onClick={placeOrder}
          disabled={isPlacing || isCartLoading || addressesLoading}
          className="w-full py-3 mt-6 cursor-pointer bg-primary text-white font-medium rounded-lg hover:bg-primary-dull transition shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {paymentOption === "COD"
            ? isPlacing
              ? "Placing..."
              : "Place Order"
            : "Proceed to Checkout"}
        </button>
      </div>
    </div>
  );
};

export default Cart;
