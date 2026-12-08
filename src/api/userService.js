import axiosInstance from "./axiosInstance";

// GET ALL USERS || ADMIN ONLY
export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get("/users");
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// GET A SINGLE USER BY ID || USER AND ADMIN
export const getUserById = async (id) => {
  try {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// UPDATE A USER || USER AND ADMIN
export const UpdateUser = async (id, userData) => {
  try {
    const response = await axiosInstance.put(`/users/${id}`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// DELETE A USER || USER AND ADMIN
export const DeleteUser = async (id) => {
  try {
    const response = await axiosInstance.delete(`/users/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

const userService = {
  getAllUsers,
  getUserById,
  UpdateUser,
  DeleteUser,
};
export default userService;
