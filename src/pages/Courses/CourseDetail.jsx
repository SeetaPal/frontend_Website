
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { getCourseById } from "../../api/courseApi";
import "./CourseDetail.css";

const IMAGE_BASE_URL = "http://127.0.0.1:8000";

function CourseDetail() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState(false);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const res = await getCourseById(id);

      console.log("Course Detail:", res.data);

      setCourse(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-box">
        <h2>Loading Course...</h2>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="loading-box">
        <h2>Course Not Found</h2>
      </div>
    );
  }

  return (
    <div className="course-detail-container">

      {/* Banner */}
      <div className="course-banner">
        <img
          src={
            course.image
              ? `${IMAGE_BASE_URL}${course.image}`
              : "https://via.placeholder.com/1200x500"
          }
          alt={course.title}
        />
      </div>

      {/* Main Layout */}
      <div className="course-detail-wrapper">

        {/* LEFT SIDE */}
        <div className="course-detail-content">

          <span className="course-level">
            {course.level}
          </span>

          <h1>{course.title}</h1>

          <p className="course-description">
            {course.description}
          </p>

          {/* Stats */}
          <div className="course-stats">

            <div>
              ⭐
              <strong>{course.ratingValue}</strong>
              <span>Rating</span>
            </div>

            <div>
              👨‍🎓
              <strong>{course.students}</strong>
              <span>Students</span>
            </div>

            <div>
              📚
              <strong>{course.lessons}</strong>
              <span>Lessons</span>
            </div>

            <div>
              ⏱
              <strong>{course.duration}</strong>
              <span>Duration</span>
            </div>

          </div>

          {/* What You'll Learn */}
          <div className="learn-box">

            <h2>What You'll Learn</h2>

            <div className="learn-list">

              <div>✅ Complete Course Understanding</div>
              <div>✅ Real World Projects</div>
              <div>✅ Industry Best Practices</div>
              <div>✅ Hands-on Learning</div>
              <div>✅ Lifetime Access</div>
              <div>✅ Certificate of Completion</div>

            </div>

          </div>

          {/* Syllabus */}
          <div className="syllabus-box">

            <h2>Course Syllabus</h2>

            <p>{course.syllabus}</p>

          </div>

        </div>

        {/* RIGHT SIDEBAR */}
        <div className="course-sidebar">

          <div className="price-card">

            <img
              src={
                course.image
                  ? `${IMAGE_BASE_URL}${course.image}`
                  : "https://via.placeholder.com/400x250"
              }
              alt={course.title}
            />

            <div className="price-content">

              <h2 className="course-price">
                ₹ {course.price}
              </h2>

              <button className="enroll-btn">
                Enroll Now
              </button>

             <button
  className={`wishlist-circle ${
    wishlist ? "active" : ""
  }`}
  onClick={() => setWishlist(!wishlist)}
>
  <FaHeart />
</button>

              <ul className="course-features">

                <li>
                  ✔ Full Lifetime Access
                </li>

                <li>
                  ✔ Certificate Included
                </li>

                <li>
                  ✔ Mobile & TV Access
                </li>

                <li>
                  ✔ Download Resources
                </li>

                <li>
                  ✔ Beginner Friendly
                </li>

                <li>
                  ✔ Practical Projects
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CourseDetail;