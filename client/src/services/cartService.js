import api from "./api";

const getCart = async () => {
  const { data } = await api.get("/cart");
  return data;
};

const addToCart = async (productId, quantity = 1) => {
  const { data } = await api.post("/cart/add", { productId, quantity });
  return data;
};

const updateCartItem = async (productId, quantity) => {
  const { data } = await api.patch(`/cart/item/${productId}`, { quantity });
  return data;
};

const removeCartItem = async (productId) => {
  const { data } = await api.delete(`/cart/item/${productId}`);
  return data;
};

const cartService = { getCart, addToCart, updateCartItem, removeCartItem };
export default cartService;

