import axiosInstance from "../utils/axiosInstance";

// AUTH
export const loginUser = (data) => axiosInstance.post("/users/login/", data);

export const registerUser = (data) => axiosInstance.post("/users/register/", data);

export const forgotPassword = (data) =>
  axiosInstance.post("/users/forgot-password/", data);

export const verifyOtp = (data) =>
  axiosInstance.post("/users/verify-otp/", data);

export const resetPassword = (data) =>
  axiosInstance.post("/users/reset-password/", data);

export const getAllUsers = () => {
  return axiosInstance.get("/users/all/");
};

export const getProfile = () => {
  return axiosInstance.get("/users/profile/");
};

// optional
export const getCurrentUser = () =>
  axiosInstance.get("/me/");

export const getUserDetails = (id) =>
  axiosInstance.get(`/users/user/${id}/`);

export const editUser = (id, data) =>
  axiosInstance.put(
    `/users/user/edit/${id}/`,
    data
  );

export const deleteUser = (id) =>
  axiosInstance.delete(
    `/users/user/delete/${id}/`
  );

export const changeRole = (id, data) =>
  axiosInstance.put(
    `/users/user/role/${id}/`,
    data
  );