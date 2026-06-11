import axiosInstance from "../utils/axiosInstance";



export const getCategories = (page = 1) =>
  axiosInstance.get(`/categories/all/?page=${page}`);

// GET SINGLE CATEGORY
export const getCategoryById = (id) =>
  axiosInstance.get(`/categories/${id}/`);

// CREATE CATEGORY
export const createCategory = (data) =>
  axiosInstance.post(
    "/categories/create/",
    data
  );

// UPDATE CATEGORY
export const updateCategory = (id, data) =>
  axiosInstance.put(
    `/categories/edit/${id}/`,
    data
  );

// DELETE CATEGORY
export const deleteCategory = (id) =>
  axiosInstance.delete(
    `/categories/delete/${id}/`
  );