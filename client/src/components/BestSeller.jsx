import { useAppContext } from "../context/AppContext";
import ProductCard from "./ProductCard";

const BestSeller = () => {
  const { products } = useAppContext();

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Best Sellers</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {products
          .filter((product) => product.inStock)
          .slice(0, 5)
          .map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
      </div>
    </div>
  );
};

export default BestSeller;
