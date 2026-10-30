import User from "../models/User.js";

//  update user cartData : /api/cart/update =>>>>>>> as presistor
export const updateCart = async (req, res) => {
  try {
    const { userId, cartItems } = req.body;

    if (
      !cartItems ||
      typeof cartItems !== "object" ||
      Array.isArray(cartItems)
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid cart data" });
    }

    await User.findByIdAndUpdate(userId, { cartItems });

    res.json({ success: true, message: "Cart Updated" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
