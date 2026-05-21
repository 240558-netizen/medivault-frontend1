import api from "./api";

// Get user profile
export const getProfile = async () => {
  return await api.get("/user/profile");
};

// Update profile
export const updateProfile = async (data) => {
  return await api.put("/user/profile", data);
};