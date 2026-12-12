/* eslint-disable @next/next/no-location-assign-relative-destination */
import axiosInstance from "./axiosInstance";

// LOGIN TO THE USER ACCOUNT || USER AND ADMIN
export const login = async (credentials) => {
  try {
    const response = await axiosInstance.post("/auth/login", credentials);
    if (response.data?.token) {
      localStorage.setItem("access_Token", response.data.token);
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// CREATE A NEW USER || USER AND ADMIN
export const register = async (data) => {
  try {
    const response = await axiosInstance.post("/auth/register", data);
    if (response.data?.token) {
      localStorage.setItem("access_Token", response.data.token);
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// LOGOUT FROM THE USER ACCOUNY || USER AND ADMIN
export const logout = async () => {
  try {
    const response = await axiosInstance.post("/auth/logout");
    if (response.data?.token) {
      localStorage.setItem("access_Token", response.data.token);
    }
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    window.location.href = "/login";
  }
};

const authService = {
  login,
  register,
  logout,
};

export default authService;
