import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";
import { useMemo } from "react";

const AllProducts = () => {
  const { products, searchQuery } = useAppContext();
  //   const [filteredProducts, setFilteredProducts] = useState([]);
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [products, searchQuery]);
  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">All Products</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filteredProducts
          .filter((product) => product.inStock)
          .map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
      </div>
    </div>
  );
};

export default AllProducts;
