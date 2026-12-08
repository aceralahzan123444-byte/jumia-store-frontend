import axiosInstance from "./axiosInstance";

// ADD A PRODUCT TO THE CART || USER AND ADMIN
export const addToCart = async (DATA) => {
  try {
    const response = await axiosInstance.post(`/cart/add`, DATA);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// GET CART CONTENT || USER AND ADMIN
export const getCart = async () => {
  try {
    const response = await axiosInstance.get(`/cart`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// UPDATE CART CONTENT || USER AND ADMIN
export const updateCart = async (itemData) => {
  try {
    const response = await axiosInstance.put(`/cart/update`, itemData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// DELETE A PRODUCT FROM THE CART || USER AND ADMIN
export const deleteCart = async (productId) => {
  try {
    const response = await axiosInstance.delete(`/cart/delete`, {
      data: { productId },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// CLEAR CART CONTENT || USER AND ADMIN
export const clearCart = async () => {
  try {
    const response = await axiosInstance.delete(`/cart/clear`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

const cartService = {
  addToCart,
  getCart,
  updateCart,
  deleteCart,
  clearCart,
};

export default cartService;
