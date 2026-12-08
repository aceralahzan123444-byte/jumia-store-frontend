import axiosInstance from "./axiosInstance";

// GET ALL ORDERS || ADMIN ONLY
export const getAllOrders = async () => {
  try {
    const response = await axiosInstance.get("/orders");
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// GET ALL ORDERS BY USER || USER AND ADMIN
export const getUserOrders = async (userId) => {
  try {
    const response = await axiosInstance.get(`/orders/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// GET A SINGLE ORDER BY ID || ADMIN ONLY
export const getOrderById = async (orderId) => {
  try {
    const response = await axiosInstance.get(`/orders/${orderId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// CREATE A NEW ORDER || USER AND ADMIN
export const CreateOrder = async (orderData) => {
  try {
    const response = await axiosInstance.post("/orders", orderData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// UPDATE A ORDER || ADMIN ONLY
export const UpdateOrder = async (orderId, orderData) => {
  try {
    const response = await axiosInstance.put(`/orders/${orderId}`, orderData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// DELETE A ORDER || ADMIN ONLYs
export const DeleteOrder = async (orderId) => {
  try {
    const response = await axiosInstance.delete(`/orders/${orderId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

