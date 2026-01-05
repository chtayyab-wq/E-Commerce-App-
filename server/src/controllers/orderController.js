import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const getUserCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate("items.product");
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

export const createOrder = async (req, res, next) => {
  try {
    const { name, email, address, phone } = req.body.purchaser || req.body;

    if (!name || !email) return res.status(400).json({ message: "Purchaser name and email are required" });

    const cart = await getUserCart(req.user._id);
    if (!cart.items.length) return res.status(400).json({ message: "Cart is empty" });

    // Build order items with current product price
    const items = [];
    let total = 0;
    for (const it of cart.items) {
      const product = await Product.findById(it.product._id || it.product);
      if (!product) continue;
      const price = product.price;
      items.push({ product: product._id, quantity: it.quantity, price });
      total += price * it.quantity;
    }

    const order = await Order.create({
      user: req.user._id,
      purchaser: { name, email, address, phone },
      items,
      total,
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    await order.populate("user", "name email");
    await order.populate("items.product", "name price");

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).populate("user", "name email").populate("items.product", "name price");
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

export const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).populate("items.product", "name price");
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["Pending", "Confirmed", "Delivered"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate("user", "name email").populate("items.product", "name price");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    next(err);
  }
};
