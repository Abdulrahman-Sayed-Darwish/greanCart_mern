import Address from "../models/Address.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Stripe from "stripe";
// placeOrderCOD
export const placeOrderCOD = async (req, res) => {
  try {
    const { userId, items, address } = req.body;

    if (!Array.isArray(items) || items.length === 0 || !address) {
      return res.status(400).json({ success: false, message: "Invalid data" });
    }
    const addressDoc = await Address.findOne({ _id: address, userId });

    if (!addressDoc) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid address" });
    }

    // هات كل المنتجات في query واحد
    const ids = items.map((i) => i.product);
    const products = await Product.find({ _id: { $in: ids } }).lean();

    // calc the amount from db
    let amount = 0;
    for (const item of items) {
      const product = products.find((p) => p._id.toString() === item.product);

      if (!product || !product.inStock) {
        return res
          .status(400)
          .json({ success: false, message: "A product is unavailable" });
      }
      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid quantity" });
      }

      amount += product.offerPrice * item.quantity;
    }

    // Tax 2%
    amount += Math.floor(amount * 0.02);

    await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "COD",
    });

    res
      .status(201)
      .json({ success: true, message: "Order Placed Successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
// Place Order Stripe : /api/order/stripe
export const placeOrderStripe = async (req, res) => {
  try {
    const { userId, items, address } = req.body;

    if (!Array.isArray(items) || items.length === 0 || !address) {
      return res.status(400).json({ success: false, message: "Invalid data" });
    }

    const addressDoc = await Address.findOne({ _id: address, userId });
    if (!addressDoc) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid address" });
    }
    //  get products from db
    const ids = items.map((i) => i.product);
    const products = await Product.find({ _id: { $in: ids } }).lean();

    let subtotal = 0;
    const productData = [];

    for (const item of items) {
      const product = products.find((p) => p._id.toString() === item.product);

      if (!product || !product.inStock) {
        return res
          .status(400)
          .json({ success: false, message: "A product is unavailable" });
      }
      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid quantity" });
      }

      const price = product.offerPrice ?? product.price;
      subtotal += price * item.quantity;
      productData.push({ name: product.name, price, quantity: item.quantity });
    }

    const tax = Math.floor(subtotal * 0.02);
    const amount = subtotal + tax;

    const order = await Order.create({
      userId,
      items: items.map((i) => ({ product: i.product, quantity: i.quantity })),
      amount,
      address,
      paymentType: "Online",
    });

    const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);

    const line_items = productData.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    if (tax > 0) {
      line_items.push({
        price_data: {
          currency: "usd",
          product_data: { name: "Tax (2%)" },
          unit_amount: tax * 100,
        },
        quantity: 1,
      });
    }

    const origin = process.env.CLIENT_URL; // مش من الـ headers

    const session = await stripeInstance.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${origin}/loader?next=my-orders`,
      cancel_url: `${origin}/cart`,
      metadata: { orderId: order._id.toString(), userId: String(userId) },
    });

    res.status(201).json({ success: true, url: session.url });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
//  Stripe webhooks

export const stripeWebhooks = async (req, res) => {
  const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers["stripe-signature"];

  // 1) تحقق إن الطلب جاي من Stripe فعلًا
  let event;
  try {
    event = stripeInstance.webhooks.constructEvent(
      req.body, // الجسم الخام (Buffer)
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    console.error("Webhook signature failed:", error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  // 2) تعامل مع الحدث
  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const { orderId, userId } = session.metadata;

        if (session.payment_status === "paid") {
          await Order.findByIdAndUpdate(orderId, { isPaid: true });
          await User.findByIdAndUpdate(userId, { cartItems: {} });
        }
        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object;
        const { orderId } = session.metadata;

        // امسح الأوردر بس لو لسه ما اتدفعش
        await Order.findOneAndDelete({ _id: orderId, isPaid: false });
        break;
      }

      default:
        console.log(`Unhandled event: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get orders bu userId : api/order/user

export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = await Order.find({
      userId,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product")
      .populate("address")
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, orders });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get all orders : api/order/seller

export const getAllOrders = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);

    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

    const filter = {
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    };

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate("items.product")
        .populate("address")
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Order.countDocuments(filter),
    ]);

    res.json({
      success: true,
      orders,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
