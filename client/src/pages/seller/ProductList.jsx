import { useChangeStock } from "../../hooks/useProducts";
import { useAppContext } from "../../context/AppContext";
import ProductListSkeleton from "../../components/skeletons/ProductListSkeleton";
import ErrorState from "../../components/ui/ErrorState";
import { getErrorMessage } from "../../lib/queryClient";
import ProductImage from "../../components/ui/ProductImage";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
const ProductList = () => {
  const {
    products,
    currency,
    productsLoading,
    productsError,
    productsErrorObj,
    refetchProducts,
  } = useAppContext();
  useDocumentTitlea("Seller Products");
  const { mutate: toggleStock, variables, isPending } = useChangeStock();

  return (
    <div className="flex-1 py-10 flex flex-col justify-between">
      <div className="w-full md:p-10 p-4">
        <h2 className="pb-4 text-xl font-semibold text-gray-800">
          All Products
        </h2>

        {productsLoading ? (
          <ProductListSkeleton />
        ) : productsError ? (
          <ErrorState
            message={getErrorMessage(productsErrorObj)}
            onRetry={refetchProducts}
          />
        ) : products.length === 0 ? (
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
                {products.map((product) => {
                  const isToggling = isPending && variables?.id === product._id;
                  return (
                    <tr
                      key={product._id}
                      className="hover:bg-gray-50/50 transition"
                    >
                      {/* Product Image & Name */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 border border-gray-200 rounded overflow-hidden bg-gray-50 shrink-0 flex items-center justify-center">
                            {product.images?.[0] && (
                              <ProductImage
                                src={product.images?.[0]}
                                alt={product.name}
                                className="w-14 h-14 border border-gray-200 rounded shrink-0"
                              />
                            )}
                          </div>
                          <span className="font-medium text-gray-800 truncate max-w-xs">
                            {product.name}
                          </span>
                        </div>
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

                      {/* In Stock Toggle */}
                      <td className="px-4 py-3">
                        <label
                          className={`relative inline-flex items-center cursor-pointer`}
                        >
                          <input
                            type="checkbox"
                            checked={product.inStock}
                            disabled={isToggling}
                            onChange={() =>
                              toggleStock({
                                id: product._id,
                                inStock: !product.inStock,
                              })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-primary transition-colors duration-200"></div>
                          <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5 shadow-sm"></span>
                        </label>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
