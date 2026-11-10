import { useAppContext } from "../context/AppContext";
import { useMyOrders } from "../hooks/useOrders";
import MyOrdersSkeleton from "../components/skeletons/MyOrdersSkeleton";
import ErrorState from "../components/ui/ErrorState";
import { getErrorMessage } from "../lib/queryClient";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const MyOrders = () => {
  const { user, userLoading, currency } = useAppContext();
  useDocumentTitle("My Orders");
  const {
    data: orders = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useMyOrders();

  const renderContent = () => {
    if (userLoading || isLoading) return <MyOrdersSkeleton />;

    if (!user) {
      return (
        <div className="text-center py-20 text-gray-500 text-lg">
          Please login to see your orders
        </div>
      );
    }
    if (isError)
      return <ErrorState message={getErrorMessage(error)} onRetry={refetch} />;

    if (orders.length === 0) {
      return (
        <div className="text-center py-20 text-gray-500 text-lg">
          You have no orders yet.
        </div>
      );
    }

    return (
      <div className="space-y-8">
        {orders.map((order, index) => (
          <div
            key={order}
            className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm"
          >
            {/* Order Header Info */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4 text-sm text-gray-600">
              <div>
                <span className="font-semibold text-gray-700">Order ID: </span>
                <span className="text-gray-500">
                  {order._id || `#${index + 1}`}
                </span>
              </div>
              <div>
                <span className="font-semibold text-gray-700">Payment: </span>
                <span className="text-indigo-600 font-medium uppercase">
                  {order.paymentType || "COD"}
                </span>
              </div>
              <div>
                <span className="font-semibold text-gray-700">
                  Total Amount:{" "}
                </span>
                <span className="text-gray-900 font-bold">
                  {currency}
                  {order.amount || "0"}
                </span>
              </div>
            </div>

            {/* Order Items List */}
            <div className="divide-y divide-gray-100">
              {order.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-gray-50/50 transition"
                >
                  {/* Product Image & Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-800 text-base md:text-lg">
                        {item.product.name}
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">
                        Category:{" "}
                        <span className="text-gray-700">
                          {item.product.category}
                        </span>
                      </p>
                      <p className="text-sm text-gray-500 mt-0.5 md:hidden">
                        Amount:{" "}
                        <span className="font-semibold text-gray-800">
                          {currency}
                          {item.product.offerPrice * item.quantity}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Status & Date */}
                  <div className="flex flex-col md:items-center text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          order.status === "Delivered"
                            ? "bg-green-500"
                            : order.status === "Shipped"
                              ? "bg-blue-500"
                              : "bg-primary"
                        }`}
                      ></span>
                      <span className="font-medium text-gray-700">
                        {order.status || "Order Placed"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">
                      Qty:{" "}
                      <span className="text-gray-700 font-medium">
                        {item.quantity}
                      </span>
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {order.date
                        ? new Date(order.date).toLocaleDateString()
                        : "Recent"}
                    </p>
                  </div>

                  {/* Item Total Amount (Desktop) */}
                  <div className="hidden md:block text-right">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Subtotal
                    </p>
                    <p className="text-base font-bold text-gray-800 mt-1">
                      {currency}
                      {item.product.offerPrice * item.quantity}
                    </p>
                  </div>

                  {/* Action Button */}
                  <div className="w-full md:w-auto flex justify-end">
                    <button
                      onClick={() => alert("Tracking feature coming soon!")}
                      className="w-full md:w-auto px-5 py-2.5 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition cursor-pointer"
                    >
                      Track Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 min-h-[70vh]">
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">
        My <span className="text-primary">Orders</span>
      </h1>
      {renderContent()}
    </div>
  );
};

export default MyOrders;
