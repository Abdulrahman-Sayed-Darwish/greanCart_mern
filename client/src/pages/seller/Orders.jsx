import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { useSellerOrders } from "../../hooks/useOrders";
import SellerOrdersSkeleton from "../../components/skeletons/SellerOrdersSkeleton";
import ErrorState from "../../components/ui/ErrorState";
import Pagination from "../../components/ui/Pagination";
import { getErrorMessage } from "../../api/axios";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
// import { getErrorMessage } from "../../lib/axios";

const Orders = () => {
  const { currency } = useAppContext();
  useDocumentTitle("Seller Orders");
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const { data, isLoading, isError, error, refetch, isPlaceholderData } =
    useSellerOrders(page);

  const orders = data?.orders ?? [];
  const totalPages = data?.pagination?.totalPages ?? 1;

  const goToPage = (p) => {
    setSearchParams({ page: p });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // لو المستخدم كتب page أكبر من الموجود، رجّعه لآخر صفحة
  useEffect(() => {
    if (data && totalPages > 0 && page > totalPages) {
      setSearchParams({ page: totalPages }, { replace: true });
    }
  }, [data, page, totalPages, setSearchParams]);

  return (
    <div className="md:p-10 p-4 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Orders List</h2>

      {isLoading ? (
        <SellerOrdersSkeleton />
      ) : isError ? (
        <ErrorState
          className="max-w-4xl"
          message={getErrorMessage(error)}
          onRetry={refetch}
        />
      ) : orders.length === 0 ? (
        <div className="text-center py-20 text-gray-500 text-lg bg-white rounded-md border border-gray-200 max-w-4xl">
          No orders yet.
        </div>
      ) : (
        <>
          <div
            className={`space-y-4 ${isPlaceholderData ? "opacity-60 transition" : ""}`}
          >
            {orders.map((order) => (
              <div
                key={order._id}
                className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-4xl rounded-lg border border-gray-200 bg-white shadow-sm text-gray-800"
              >
                {/* Product Info & Image */}
                <div className="flex gap-4 items-start">
                  <div className="space-y-1">
                    {order.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex flex-col justify-center"
                      >
                        <img
                          className="w-12 h-12 object-cover opacity-80 mt-1 shrink-0"
                          src={item.product?.images?.[0]}
                          alt={item.product?.name ?? "Product"}
                        />
                        <p className="font-medium text-gray-800">
                          {item.product?.name}{" "}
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
                    {order.address?.firstName} {order.address?.lastName}
                  </p>
                  <p>
                    {order.address?.street}, {order.address?.city},{" "}
                    {order.address?.state}, {order.address?.zipcode},{" "}
                    {order.address?.country}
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
                      className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        order.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={goToPage}
            disabled={isPlaceholderData}
          />
        </>
      )}
    </div>
  );
};

export default Orders;
