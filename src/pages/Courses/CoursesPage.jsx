


// new

import React, { useEffect, useState } from "react";
import { getCourses } from "../../api/courseApi";
import { FaSearch, FaHeart } from "react-icons/fa";
import CommonBanner from "../../components/CommonBanner";
import "./CoursesPage.css";
import { useNavigate } from "react-router-dom";


const IMAGE_BASE_URL = "http://127.0.0.1:8000";

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetchCourses(currentPage);
  }, [currentPage]);

  const fetchCourses = async (page) => {
    try {
      setLoading(true);

      const res = await getCourses(page);

      setCourses(res.data.results || []);
      setTotalPages(Math.ceil(res.data.count / 5));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };



  const filteredCourses = courses.filter((course) =>
    course.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <CommonBanner
        title="All Courses"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Courses" },
        ]}
      />

      <section className="course-topbar">
        <h3>Total Courses: {filteredCourses.length}</h3>

        <div className="course-search">
          <input
            type="text"
            placeholder="Search Course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button>
            <FaSearch />
          </button>
        </div>
      </section>

      <div className="courses-container">
        {loading ? (
          <h2 className="loading-text">Loading...</h2>
        ) : (
          <>
            <div className="courses-grid">
              {filteredCourses.map((course) => (
                <div className="course-card" key={course.id}>
                  <div className="course-image-wrapper">
                    <img
                      src={
                        course.image
                          ? `${IMAGE_BASE_URL}${course.image}`
                          : "https://via.placeholder.com/400x250"
                      }
                      alt={course.title}
                    />

                    <button
                      className={`wishlist-circle ${wishlist ? "active" : ""
                        }`}
                      onClick={() => setWishlist(!wishlist)}
                    >
                      <FaHeart />
                    </button>

                  </div>

                  <div className="course-content">
                    <span className="level">
                      {course.level}
                    </span>

                    <h3>{course.title}</h3>

                    <p>
                      {course.description?.slice(0, 90)}
                      ...
                    </p>

                    <div className="course-meta">
                      <span>
                        ⭐ {course.ratingValue}
                      </span>

                      <span>
                        👨‍🎓 {course.students}
                      </span>
                    </div>

                    <div className="course-meta">
                      <span>
                        📚 {course.lessons} Lessons
                      </span>

                      <span>
                        ⏱ {course.duration}
                      </span>
                    </div>

                   <div className="course-footer">
  <h4>₹{course.price}</h4>

  <button
    className="details-btn"
    onClick={() =>
      navigate(`/CourseDetail/${course.id}`)
    }
  >
    View Details
  </button>
</div>
                  </div>
                </div>
              ))}
            </div>

            {/* PAGINATION */}
            <div className="pagination-container">

              <button
                className="pagination-arrow"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(currentPage - 1)
                }
              >
                ←
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`page-number ${currentPage === index + 1
                      ? "active-page"
                      : ""
                    }`}
                  onClick={() =>
                    setCurrentPage(index + 1)
                  }
                >
                  {index + 1}
                </button>
              ))}

              <button
                className="pagination-arrow"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage(currentPage + 1)
                }
              >
                →
              </button>

            </div>
          </>
        )}
      </div>
    </>
  );
}

export default CoursesPage;