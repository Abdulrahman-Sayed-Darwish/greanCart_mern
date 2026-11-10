import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const ProductCategory = () => {
  const { products } = useAppContext();
  const { category } = useParams();
  useDocumentTitle(
    category ? category[0].toUpperCase() + category.slice(1) : "Products",
  );
  const searchCategory = categories.find(
    (c) => c.path.toLowerCase() === category?.toLowerCase(),
  )?.text;

  const filteredProductsByCategory = products.filter(
    (p) => p.category.toLowerCase() === category?.toLowerCase(),
  );

  return (
    <div className="my-10 px-4 md:px-16 lg:px-24">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 capitalize">
          {searchCategory || category}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Showing {filteredProductsByCategory.length} products in this category
        </p>
      </div>

      {filteredProductsByCategory.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredProductsByCategory.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-gray-500 text-lg">
            No products found in this category.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;
