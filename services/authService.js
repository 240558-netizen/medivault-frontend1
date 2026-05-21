import api from "./api";

// Register user
export const registerUser = async (data) => {
  return await api.post("/auth/register", data);
};

// Login user
export const loginUser = async (data) => {
  return await api.post("/auth/login", data);
};

// Get logged-in user
export const getUser = async () => {
  return await api.get("/auth/me");
};