import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard"; // لو عاوز تعرض المنتجات المشابهة تحت
import { assets } from "../assets/assets";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, navigate, addToCart, currency } = useAppContext();
  const [thumbnail, setThumbnail] = useState("");
  const product = products.find((item) => item._id === id);

  useEffect(() => {
    if (product && product.images && product.images.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setThumbnail(product.images[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  const relatedProducts = products.filter(
    (rp) => rp.category === product.category && rp._id !== product._id,
  );

  const navigateTo = (path) => {
    navigate(path);
  };

  return (
    <div className="max-w-6xl w-full px-6 mt-14 mx-auto">
      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm">
        <span
          className="cursor-pointer hover:text-primary"
          onClick={() => navigateTo("/")}
        >
          Home
        </span>{" "}
        /
        <span
          onClick={() => navigateTo("/products")}
          className="cursor-pointer hover:text-primary"
        >
          {" "}
          Products
        </span>{" "}
        /
        <span
          onClick={() =>
            navigateTo(`/products/${product.category.toLowerCase()}`)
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
            {product.images.map((image, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(image)}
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
              alt="Selected product"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="text-sm w-full md:w-1/2">
          <h1 className="text-3xl font-medium text-gray-900">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-0.5 mt-2">
            {Array(5)
              .fill("")
              .map((_, i) => (
                <img src={i < 4 ? assets.star_icon : assets.star_dull_icon} />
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

      {/* Related Products Section (اختياري لو تحب تعرضهم تحت) */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Related Products
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {relatedProducts
              .filter((product) => product.inStock)
              .slice(0, 5)
              .map((prod) => (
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
