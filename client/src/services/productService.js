import api from "./api";

const getProducts = async () => {
  const { data } = await api.get("/products");
  return data;
};

const createProduct = async (payload) => {
  const { data } = await api.post("/products", payload);
  return data;
};

const updateProduct = async (id, payload) => {
  const { data } = await api.put(`/products/${id}`, payload);
  return data;
};

const deleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};

const productService = { getProducts, createProduct, updateProduct, deleteProduct };
export default productService;

