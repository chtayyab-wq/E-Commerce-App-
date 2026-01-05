import api from "./api";

const createOrder = async (payload) => {
  const { data } = await api.post("/orders", payload);
  return data;
};

const getOrders = async () => {
  const { data } = await api.get("/orders");
  return data;
};

const getUserOrders = async () => {
  const { data } = await api.get("/orders/user");
  return data;
};

const updateOrderStatus = async (orderId, status) => {
  const { data } = await api.patch(`/orders/${orderId}/status`, { status });
  return data;
};

const orderService = { createOrder, getOrders, getUserOrders, updateOrderStatus };
export default orderService;
