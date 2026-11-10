import { useMemo } from "react";
import ProductCard from "../components/ProductCard";
import ProductCardSkeleton from "../components/skeletons/ProductCardSkeleton";
import { useAppContext } from "../context/AppContext";
import { useDebounce } from "../hooks/useDebounce";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { motion } from "framer-motion";

const SKELETON_COUNT = 10;

const AllProducts = () => {
  const { products, searchQuery, productsLoading } = useAppContext();
  useDocumentTitle("All Products"); // title document
  const debouncedQuery = useDebounce(searchQuery, 300);

  const filteredProducts = useMemo(() => {
    const query = debouncedQuery.trim().toLowerCase();
    return products.filter(
      (product) =>
        product.inStock && product.name.toLowerCase().includes(query),
    );
  }, [products, debouncedQuery]);

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">All Products</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {productsLoading ? (
          Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))
        ) : filteredProducts.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-20">
            No products found.
          </p>
        ) : (
          filteredProducts.map((p, i) => (
            <motion.div
              key={p._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.4) }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllProducts;
