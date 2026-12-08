import axiosInstance from "./axiosInstance";

// CREATE A NEW CATEGORY || ADMIN ONLY
const createCategory = async (categoryData) => {
  try {
    const response = await axiosInstance.post("/categories", categoryData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// GET ALL CATEGORIES || USER AND ADMIN
const getAllCategories = async () => {
  try {
    const response = await axiosInstance.get("/categories");
    return response.data.category;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// GET A SINGLE CATEGORY BY ID || USER AND ADMIN
const getCategoryById = async (id) => {
  try {
    const response = await axiosInstance.get(`/categories/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// UPDATE A CATEGORY || ADMIN ONLY
const updateCategory = async (id, categoryData) => {
  try {
    const response = await axiosInstance.put(`/categories/${id}`, categoryData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
// DELETE A CATEGORY || ADMIN ONLY
const deleteCategory = async (id) => {
  try {
    const response = await axiosInstance.delete(`/categories/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

const categoryService = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};

export default categoryService;
