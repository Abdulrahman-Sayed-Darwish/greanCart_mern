import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import ProductDetailsSkeleton from "../components/skeletons/ProductDetailsSkeleton";
import { assets } from "../assets/assets";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, productsLoading, navigate, addToCart, currency } =
    useAppContext();
  const [selectedImage, setSelectedImage] = useState(null);

  const product = products.find((item) => item._id === id);
  useDocumentTitle(product?.name);

  if (productsLoading) return <ProductDetailsSkeleton />;
  if (!product) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <p className="text-gray-500 text-lg">Product not found.</p>
        <button
          onClick={() => navigate("/products")}
          className="px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-lg transition cursor-pointer"
        >
          Back to products
        </button>
      </div>
    );
  }

  // الصورة المختارة، أو أول صورة كـ default (من غير useEffect)
  const thumbnail = selectedImage ?? product.images?.[0] ?? "";

  const relatedProducts = products
    .filter(
      (rp) =>
        rp.category === product.category &&
        rp._id !== product._id &&
        rp.inStock,
    )
    .slice(0, 5);

  return (
    <div className="max-w-6xl w-full px-6 mt-14 mx-auto">
      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm">
        <span
          className="cursor-pointer hover:text-primary"
          onClick={() => navigate("/")}
        >
          Home
        </span>{" "}
        /
        <span
          onClick={() => navigate("/products")}
          className="cursor-pointer hover:text-primary"
        >
          {" "}
          Products
        </span>{" "}
        /
        <span
          onClick={() =>
            navigate(`/products/${product.category.toLowerCase()}`)
          }
          className="cursor-pointer hover:text-primary"
        >
          {" "}
          {product.category}
        </span>{" "}
        /<span className="text-primary font-medium"> {product.name}</span>
      </p>

      <div className="flex flex-col md:flex-row gap-16 mt-6">
        {/* Images Gallery */}
        <div className="flex gap-3">
          <div className="flex flex-col gap-3">
            {product.images?.map((image, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(image)}
                className={`border max-w-24 rounded overflow-hidden cursor-pointer transition ${
                  thumbnail === image ? "border-primary" : "border-gray-500/30"
                }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="border border-gray-500/30 max-w-100 h-96 rounded overflow-hidden flex items-center justify-center bg-gray-50">
            <img
              src={thumbnail}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="text-sm w-full md:w-1/2">
          <h1 className="text-3xl font-medium text-gray-900">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-0.5 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <img
                key={i}
                src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                alt=""
              />
            ))}
            <span className="text-base ml-2 text-gray-600">({4})</span>
          </div>

          {/* Price */}
          <div className="mt-6">
            <p className="text-gray-400 line-through text-base">
              MRP: {currency}
              {product.price}
            </p>
            <p className="text-3xl font-bold text-gray-900 mt-1">
              {currency}
              {product.offerPrice}
            </p>
            <span className="text-gray-500 text-xs">
              (inclusive of all taxes)
            </span>
          </div>

          {/* Description */}
          <p className="text-base font-medium mt-6 text-gray-800">
            About Product
          </p>
          <ul className="list-disc ml-4 text-gray-600 mt-2 space-y-1">
            {product.description?.map((desc, index) => (
              <li key={index}>{desc}</li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex items-center mt-10 gap-4 text-base">
            <button
              onClick={() => addToCart(product._id)}
              className="w-full py-3.5 cursor-pointer font-medium bg-gray-50 text-primary border border-primary-dull rounded-lg hover:bg-gray-100 transition"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product._id);
                navigate("/cart");
              }}
              className="w-full py-3.5 cursor-pointer font-medium bg-primary text-white rounded-lg hover:bg-primary-dull transition"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Related Products
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <button
              onClick={() => navigate("/products")}
              className="px-8 py-3 font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg transition cursor-pointer"
            >
              See more
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
