import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";

const ProductList = () => {
  const { products, currency, axios, fetchProducts, productsLoading } =
    useAppContext();
  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post("/api/product/stock", { id, inStock });
      if (data.success) {
        toast.success(data.message);
        await fetchProducts();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (productsLoading) return <p>Loading...</p>;
  return (
    <div className="flex-1 py-10 flex flex-col justify-between">
      <div className="w-full md:p-10 p-4">
        <h2 className="pb-4 text-xl font-semibold text-gray-800">
          All Products
        </h2>

        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-lg bg-white rounded-md border border-gray-200">
            No products found.
          </div>
        ) : (
          <div className="w-full max-w-4xl overflow-hidden rounded-lg bg-white border border-gray-200 shadow-sm">
            <table className="w-full border-collapse text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-gray-800 uppercase text-xs tracking-wider border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold hidden md:table-cell">
                    Selling Price
                  </th>
                  <th className="px-4 py-3 font-semibold">In Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-gray-50/50 transition"
                  >
                    {/* Product Image & Name */}
                    <td className="px-4 py-3 flex items-center space-x-3">
                      <div className="w-14 h-14 border border-gray-200 rounded overflow-hidden bg-gray-50 flex-shrink-0 flex items-center justify-center">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-medium text-gray-800 truncate max-w-xs">
                        {product.name}
                      </span>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3 text-gray-600">
                      {product.category}
                    </td>

                    {/* Selling Price (Hidden on mobile) */}
                    <td className="px-4 py-3 font-semibold text-gray-800 hidden md:table-cell">
                      {currency}
                      {product.offerPrice}
                    </td>

                    {/* In Stock Toggle Switch */}
                    <td className="px-4 py-3">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          onClick={() =>
                            toggleStock(product._id, !product.inStock)
                          }
                          type="checkbox"
                          checked={product.inStock}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-primary transition-colors duration-200"></div>
                        <span className="dot absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5 shadow-sm"></span>
                      </label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
