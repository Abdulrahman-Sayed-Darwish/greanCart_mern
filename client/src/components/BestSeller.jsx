import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./skeletons/ProductCardSkeleton";

const BEST_SELLER_COUNT = 5;

// برا الـ component عشان ما يتعادش إنشاؤهم مع كل render
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const BestSeller = () => {
  const { products, productsLoading } = useAppContext();

  const bestSellers = products
    .filter((product) => product.inStock)
    .slice(0, BEST_SELLER_COUNT);

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Best Sellers</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {productsLoading
          ? Array.from({ length: BEST_SELLER_COUNT }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          : bestSellers.map((p, i) => (
              <motion.div
                key={p._id}
                variants={item}
                initial="hidden"
                animate="show"
                transition={{ delay: i * 0.06 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
      </div>
    </div>
  );
};

export default BestSeller;
