import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Orders = () => {
  const { currency, axios, isSeller } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const fetchAllOrders = async () => {
    try {
      setIsLoading(true);
      const { data } = await axios.get("/api/order/seller");
      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isSeller) fetchAllOrders();
  }, [isSeller]);

  if (isLoading) return <p>Loading orders...</p>;
  if (orders.length === 0) return <p>No orders yet</p>;
  return (
    <div className="md:p-10 p-4 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Orders List</h2>

      {orders.map((order, index) => (
        <div
          key={order._id}
          className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-4xl rounded-lg border border-gray-200 bg-white shadow-sm text-gray-800"
        >
          {/* Product Info & Image */}
          <div className="flex gap-4 items-start">
            <div className="space-y-1">
              {order.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex flex-col justify-center">
                  <img
                    className="w-12 h-12 object-cover opacity-80 mt-1 shrink-0"
                    src={item.product?.images?.[0]}
                    alt="boxIcon"
                  />
                  <p className="font-medium text-gray-800">
                    {item.product.name}{" "}
                    <span className="text-primary font-semibold">
                      x {item.quantity}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Address */}
          <div className="text-sm text-gray-600">
            <p className="font-medium text-gray-800 mb-1">
              {order.address.firstName} {order.address.lastName}
            </p>
            <p>
              {order.address.street}, {order.address.city},{" "}
              {order.address.state}, {order.address.zipcode},{" "}
              {order.address.country}
            </p>
          </div>

          {/* Order Amount */}
          <p className="font-semibold text-base my-auto text-gray-800">
            {currency}
            {order.amount}
          </p>

          {/* Order Meta Data */}
          <div className="flex flex-col text-sm text-gray-600 space-y-1">
            <p>
              <span className="font-medium text-gray-800">Method:</span>{" "}
              {order.paymentType}
            </p>
            <p>
              <span className="font-medium text-gray-800">Date:</span>{" "}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
            <p className="flex items-center gap-1.5">
              <span className="font-medium text-gray-800">Payment:</span>
              <span
                className={`px-2 py-0.5 rounded text-xs font-semibold ${order.isPaid ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
              >
                {order.isPaid ? "Paid" : "Pending"}
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
