import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
const ProductCard = ({ product }) => {
  const { currency, cartItems, addToCart, updateCartItem, navigate } =
    useAppContext();

  return (
    product && (
      <div className="border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white  w-full mx-auto">
        <div
          onClick={() => {
            navigate(
              `/products/${product.category.toLowerCase()}/${product._id}`,
            );

            scrollTo(0, 0);
          }}
          className="group cursor-pointer flex items-center justify-center px-2"
        >
          <img
            className="group-hover:scale-105 transition max-w-26 md:max-w-36 object-contain h-36"
            src={product.images[0]}
            alt={product.name}
          />
        </div>
        <div className="text-gray-500/60 text-sm mt-2">
          <p>{product.category}</p>
          <p className="text-gray-700 font-medium text-lg truncate w-full">
            {product.name}
          </p>
          <div className="flex items-center gap-0.5 mt-1">
            {Array(5)
              .fill("")
              .map((_, i) => (
                <img
                  key={i}
                  className="w-3.5 h-3.5" // تم تصحيح الكلاس هنا
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt="star"
                />
              ))}
            <span className="text-xs ml-1">4</span>
          </div>
          <div className="flex items-end justify-between mt-3">
            <p className="md:text-xl text-base font-medium text-primary">
              {currency}
              {product.offerPrice}{" "}
              <span className="text-gray-500/60 md:text-sm text-xs line-through">
                {currency}
                {product.price}
              </span>
            </p>
            <div className="text-primary">
              {!cartItems[product._id] ? (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-1 bg-primary/10 border border-primary/30 md:w-[80px] w-[64px] h-[34px] rounded text-primary font-medium cursor-pointer hover:bg-primary/20 transition-colors"
                  onClick={(e) => {
                    (addToCart(product._id), e.stopPropagation());
                  }}
                >
                  <img
                    src={assets.cart_icon}
                    alt="cart_icon"
                    className="w-4 h-4"
                  />
                  Add
                </motion.button>
              ) : (
                <div className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-primary/15 border border-primary/30 rounded select-none text-primary">
                  <button
                    onClick={() =>
                      updateCartItem(product._id, cartItems[product._id] - 1)
                    }
                    className="cursor-pointer text-md px-2 h-full hover:bg-primary/20 transition-colors rounded-l"
                  >
                    -
                  </button>
                  <span className="w-5 text-center text-gray-800 font-semibold">
                    {cartItems[product._id]}
                  </span>
                  <button
                    onClick={() =>
                      updateCartItem(product._id, cartItems[product._id] + 1)
                    }
                    className="cursor-pointer text-md px-2 h-full hover:bg-primary/20 transition-colors rounded-r"
                    aria-label="increase quantity"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductCard;
