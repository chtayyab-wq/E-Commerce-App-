import api from "./api";

const login = async (payload) => {
  const { data } = await api.post("/auth/login", payload);
  return data;
};

const signup = async (payload) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

const authService = { login, signup };
export default authService;

