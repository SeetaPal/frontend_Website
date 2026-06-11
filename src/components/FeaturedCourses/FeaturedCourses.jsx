

import { useEffect, useState } from "react";
import "./FeaturedCourses.css";
import { Link } from "react-router-dom";
import dotsShape from "../../assets/images/shape-13.png";
import circleShape from "../../assets/images/circleShape.png";
import blobShape from "../../assets/images/blobShape.png";
import dotsShapeRed from "../../assets/images/shape-37.png";

import { getCategories } from "../../api/categoryApi";

function FeaturedCourses() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await getCategories(1);

      setCategories(res.data.results); // 👈 API results yaha aata hai
      setLoading(false);
    } catch (error) {
      console.log("Error fetching categories:", error);
      setLoading(false);
    }
  };

  // backend image base URL (important)
  const IMAGE_BASE_URL = "http://127.0.0.1:8000";

  return (
    <section>

      <div className="ebCourse-container">

        <p className="ebCourse-subtitle">POPULAR COURSES</p>
        <h2 className="ebCourse-title">Pick A Course To Get Started</h2>

        {loading ? (
          <p>Loading categories...</p>
        ) : (
          <div className="ebCourse-grid">

            {categories.map((item) => (
              <div className="ebCourse-card" key={item.id}>

                <div className="ebCourse-imgBox">
                  <img
                    src={`${IMAGE_BASE_URL}${item.image}`}
                    alt={item.name}
                  />

                  <span className="ebCourse-duration">⏱ 10 hours</span>
                  <div className="ebCourse-wishlist">❤️</div>
                </div>

                <div className="ebCourse-content">

                  <span className="ebCourse-levelBadge">
                    Category
                  </span>

                  <h3 className="ebCourse-courseTitle">
                    {item.name}
                  </h3>

                  <div className="ebCourse-rating">
                    ⭐ 5.0 / 3 Ratings
                  </div>

                  <div className="ebCourse-price">
                    $30
                  </div>

                  <div className="ebCourse-meta">
                    <span>📘 11 Lessons</span>
                    <span>👥 227 Students</span>
                  </div>

                  <p className="ebCourse-desc">
                    {item.description?.slice(0, 80)}...
                  </p>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* BUTTON */}
       
        <div className="ebCourse-btnWrapper">
  <Link to="/courses">
    <button className="ebCourse-moreBtn">
      Browse More Courses
    </button>
  </Link>
</div>

      </div>

      {/* STATS SECTION (same as before) */}
      <div className="ebCourse-statsSection">

        <img src={dotsShape} className="ebCourse-shapeDots" />
        <img src={circleShape} className="ebCourse-shapeCircle" />

        <div className="ebCourse-shapeGroup">
          <img src={blobShape} className="ebCourse-shapeBlob" />
          <img src={dotsShapeRed} className="ebCourse-shapeDotsRed" />
        </div>

        <div className="ebCourse-statsCard">

          <div className="ebCourse-statItem">
            <h2 className="ebCourse-green">45.2K</h2>
            <p>STUDENT ENROLLED</p>
          </div>

          <div className="ebCourse-statItem">
            <h2 className="ebCourse-red">32.4K</h2>
            <p>CLASS COMPLETED</p>
          </div>

          <div className="ebCourse-statItem">
            <h2 className="ebCourse-orange">354+</h2>
            <p>TOP INSTRUCTORS</p>
          </div>

          <div className="ebCourse-statItem">
            <h2 className="ebCourse-purple">99.9%</h2>
            <p>SATISFACTION RATE</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default FeaturedCourses;