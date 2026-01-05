import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const getUserCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

export const addToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const cart = await getUserCart(req.user._id);
  const existingItem = cart.items.find((item) => item.product.toString() === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }
  await cart.save();
  await cart.populate("items.product");
  res.status(201).json(cart);
};

export const getCart = async (req, res) => {
  const cart = await getUserCart(req.user._id);
  await cart.populate("items.product");
  res.json(cart);
};

export const updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const { productId } = req.params;
  const cart = await getUserCart(req.user._id);
  const item = cart.items.find((it) => it.product.toString() === productId);
  if (!item) return res.status(404).json({ message: "Item not found" });
  item.quantity = quantity;
  await cart.save();
  await cart.populate("items.product");
  res.json(cart);
};

export const removeCartItem = async (req, res) => {
  const { productId } = req.params;
  const cart = await getUserCart(req.user._id);
  cart.items = cart.items.filter((it) => it.product.toString() !== productId);
  await cart.save();
  await cart.populate("items.product");
  res.json(cart);
};

