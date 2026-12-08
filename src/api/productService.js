import axiosInstance from "./axiosInstance";

// GET ALL PRODUCTS || USER AND ADMIN
export const getAllProducts = async () => {
  try {
    const response = await axiosInstance.get("/products");
    return response.data.product;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// GET A SINGLE PRODUCT BY ID || USER AND ADMIN
export const getProductById = async (id) => {
  try {
    const response = await axiosInstance.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// CREATE A NEW PRODUCT || ADMIN ONLY
export const createProduct = async (productData) => {
  try {
    const response = await axiosInstance.post("/products", productData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// UPDATE A PRODUCT || ADMIN ONLY
export const updateProduct = async (id, productData) => {
  try {
    const response = await axiosInstance.put(`/products/${id}`, productData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// DELETE A PRODUCT || ADMIN ONLY
export const deleteProduct = async (id) => {
  try {
    const response = await axiosInstance.delete(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

const productService = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default productService;
