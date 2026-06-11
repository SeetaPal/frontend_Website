import axiosInstance from "../utils/axiosInstance";

/**
 * ENROLL USER IN COURSE
 */
export const enrollCourse = (courseId) =>
  axiosInstance.post("enrollments/enroll/", {
    course_id: courseId,
  });

/**
 * MY ENROLLMENTS (USER)
 */
export const getMyEnrollments = () =>
  axiosInstance.get("enrollments/my/");


export const getAllEnrollments = () =>
  axiosInstance.get("enrollments/all/");


/**
 * COURSE ENROLLMENTS (ADMIN / INSTRUCTOR)
 */
export const getCourseEnrollments = (courseId) =>
  axiosInstance.get(`enrollments/course/${courseId}/`);

/**
 * UPDATE ENROLLMENT STATUS (ADMIN / INSTRUCTOR)
 */

export const updateEnrollmentStatus = (id, status) => {
  return axiosInstance.put(`enrollments/update/${id}/`, {
    status: status.trim().toLowerCase(),
  });
};

export const deleteEnrollment = (id) => {
  return axiosInstance.delete(
    `/enrollments/delete/${id}/`
  );
};