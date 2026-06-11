import React, { useEffect, useState } from "react";
import {
  getMyEnrollments,
  deleteEnrollment,
} from "../../api/enrollmentsApi";

const EnrollmentsPage = () => {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const res = await getMyEnrollments();
      setEnrollments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEnrollment(id);
      setEnrollments(enrollments.filter((e) => e.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="enroll-container">

      <h2>My Enrollments</h2>

      <div className="enroll-grid">

        {enrollments.map((item) => (
          <div key={item.id} className="enroll-card">

            <h3>{item.course?.title}</h3>

            <p>Status: <b>{item.status}</b></p>

            <p>Enrolled At: {new Date(item.created_at).toLocaleDateString()}</p>

            <div className="btn-group">

              <button className="view-btn">
                View Course
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default EnrollmentsPage;