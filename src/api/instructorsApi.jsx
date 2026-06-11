import axiosInstance from "../utils/axiosInstance";

// ===============================
// GET ALL INSTRUCTORS
// ===============================
// export const getInstructors = () =>
//   axiosInstance.get("/instructors/");

export const getInstructors = (page = 1) =>
  axiosInstance.get(`/instructors/?page=${page}`);

// ===============================
// GET SINGLE INSTRUCTOR DETAIL
// ===============================
export const getInstructorById = (id) =>
  axiosInstance.get(`/instructors/${id}/`);


// ===============================
// ADD NEW INSTRUCTOR (ADMIN)
// ===============================
export const addInstructor = (data) => {
  console.log("API CALLED");
  return axiosInstance.post("/instructors/add/", data);
};


// ===============================
// UPDATE INSTRUCTOR (ADMIN)
// ===============================
export const updateInstructor = (id, data) =>
  axiosInstance.put(`/instructors/update/${id}/`, data);


// ===============================
// DELETE INSTRUCTOR (OPTIONAL)
// (agar backend add kare to use hoga)
// ===============================

export const deleteInstructor = (id) =>
  axiosInstance.delete(`/instructors/delete/${id}/`);