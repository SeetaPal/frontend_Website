import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getInstructorById } from "../../api/instructorsApi";
import "./InstructorDetail.css";
import { useNavigate } from "react-router-dom";


const InstructorDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [instructor, setInstructor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInstructor();
  }, [id]);

  const fetchInstructor = async () => {
    try {
      const res = await getInstructorById(id);
      setInstructor(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (!instructor) return <h2>No Instructor Found</h2>;

  return (
    <div className="instructor-detail">

      {/* HERO SECTION */}
      <div className="instructor-hero">

        <div className="hero-content">

          <span className="tag">Top Instructor</span>

          <h1>{instructor.name}</h1>

          <p className="bio">
            {instructor.bio}
          </p>

          <div className="stats">

            <div className="stat-card">
              <h3>{instructor.courses_count || 0}</h3>
              <p>Courses</p>
            </div>

            <div className="stat-card">
              <h3>{instructor.students_count || 0}</h3>
              <p>Students</p>
            </div>

            <div className="stat-card">
              <h3>{instructor.rating || 4.8}</h3>
              <p>Rating</p>
            </div>

          </div>

        </div>

        <div className="hero-image">
          <img
            src={
              instructor.image
                ? `http://127.0.0.1:8000${instructor.image}`
                : "https://via.placeholder.com/350"
            }
            alt={instructor.name}
          />
        </div>

      </div>

      {/* COURSES SECTION */}
      <div className="courses-section">

        <h2>Courses by {instructor.name}</h2>

        <div className="course-grid">

          {instructor.courses?.length > 0 ? (
            instructor.courses.map((course) => (
              <div className="course-card" key={course.id}>

                <div className="course-top">
                  <span>Best Seller</span>
                </div>

                <h3>{course.title}</h3>

                <p>
                  {course.description?.slice(0, 100)}...
                </p>

                {/* <button>
                  View Course
                </button> */}

                 <button
    className="details-btn"
    onClick={() =>
      navigate(`/CourseDetail/${course.id}`)
    }
  >
    View Details
  </button>

              </div>
            ))
          ) : (
            <p>No Courses Available</p>
          )}

        </div>

      </div>

    </div>
  );
};

export default InstructorDetail;