import Cart from "../models/Cart.js";

export const getUserProductActivity = async (_req, res) => {
  const carts = await Cart.find()
    .populate("user", "name email role")
    .populate("items.product", "name price description");

  const activity = carts.flatMap((cart) =>
    cart.items.map((item) => ({
      user: cart.user,
      product: item.product,
      quantity: item.quantity,
      addedAt: item.addedAt,
    }))
  );

  res.json(activity);
};

