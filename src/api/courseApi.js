import axiosInstance from "../utils/axiosInstance";

// COURSE
// export const getCourses = () => axiosInstance.get("/courses/");

export const getCourses = (page = 1) =>
  axiosInstance.get(`/courses/all/?page=${page}`);

export const getCourseById = (id) =>
  axiosInstance.get(`/courses/${id}/`);

export const getCoursesByCategory = (id) =>
  axiosInstance.get(`/courses/category/${id}/`);

export const getCoursesByInstructor = (id) =>
  axiosInstance.get(`/courses/instructor/${id}/`);

export const createCourse = (data) =>
  axiosInstance.post("/courses/create/", data);

export const updateCourse = (id, data) =>
  axiosInstance.put(`/courses/update/${id}/`);

export const deleteCategory = (id) =>
  axiosInstance.delete(`/categories/delete/${id}/`);