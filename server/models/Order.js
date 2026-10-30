import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "product",
          required: true,
        },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    amount: { type: Number, required: true, min: 0 },
    address: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "address",
      required: true,
    },
    status: {
      type: String,
      enum: ["Order Placed", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Order Placed",
    },
    paymentType: { type: String, enum: ["COD", "Online"], required: true },
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Order = mongoose.models.order || mongoose.model("order", orderSchema);

export default Order;
