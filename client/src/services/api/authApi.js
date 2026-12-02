import axiosClient from "./axiosClient";

// Login user
export const login = async (credentials) => {
  const response = await axiosClient.post("/auth/login", credentials);

  return response.data;
};

// Get currently logged-in user
export const getMe = async () => {
  const response = await axiosClient.get("/auth/me");

  return response.data;
};

// Logout user
export const logout = async () => {
  const response = await axiosClient.post("/auth/logout");

  return response.data;
};
