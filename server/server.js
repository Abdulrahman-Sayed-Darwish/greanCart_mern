import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";
import userRouter from "./routes/user.route.js";
import sellerRouter from "./routes/seller.route.js";
import connectCloudinary from "./configs/cloudinary.js";
import productRouter from "./routes/product.route.js";
import cartRouter from "./routes/cart.route.js";
import addressRouter from "./routes/address.route.js";
import orderRouter from "./routes/order.route.js";
// import helmet from "helmet";
import { stripeWebhooks } from "./controllers/order.controller.js";
const app = express();

const PORT = process.env.PORT || 4000;
await connectDB();
await connectCloudinary();
// app.use(helmet());
// allow multiple origins
const allowedOrigins = [
  "http://localhost:5173",
  "https://grean-cart-mern-vvtq.vercel.app",
];
// Middleware configuration
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.post("/stripe", express.raw({ type: "application/json" }), stripeWebhooks);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Hello");
});
app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/user", userRouter);
app.use("/api/seller", sellerRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message:
      status >= 500 && process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
});
app.listen(PORT, () => {
  console.log(`The Server is running on ${PORT} `);
});
