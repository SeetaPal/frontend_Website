

import "./Categories.css";

import {
  FaBriefcase,
  FaPaintBrush,
  FaUserGraduate,
  FaHeartbeat,
  FaDatabase,
  FaBullhorn,
  FaMoneyBillWave,
  FaLaptopCode,
  FaCamera,
} from "react-icons/fa";

const categories = [
  { id: 1, name: "Business Management", icon: <FaBriefcase />, count: 120, className: "ebCat-c1" },
  { id: 2, name: "Arts & Design", icon: <FaPaintBrush />, count: 80, className: "ebCat-c2" },
  { id: 3, name: "Personal Development", icon: <FaUserGraduate />, count: 60, className: "ebCat-c3" },
  { id: 4, name: "Health & Fitness", icon: <FaHeartbeat />, count: 45, className: "ebCat-c4" },
  { id: 5, name: "Data Science", icon: <FaDatabase />, count: 70, className: "ebCat-c5" },
  { id: 6, name: "Marketing", icon: <FaBullhorn />, count: 35, className: "ebCat-c6" },
  { id: 7, name: "Business & Finance", icon: <FaMoneyBillWave />, count: 45, className: "ebCat-c7" },
  { id: 8, name: "Computer Science", icon: <FaLaptopCode />, count: 35, className: "ebCat-c8" },
  { id: 9, name: "Video & Photography", icon: <FaCamera />, count: 70, className: "ebCat-c9" },
];

function Categories() {
  return (
    <section className="ebCat-section">
      <h2 className="ebCat-title">Top Categories</h2>

      <p className="ebCat-subtitle">
        Browse courses by popular categories
      </p>

      <div className="ebCat-grid">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`ebCat-card ${cat.className}`}
          >
            <div className="ebCat-icon-box">
              {cat.icon}
            </div>

            <div className="ebCat-content">
              <h3>{cat.name}</h3>
              <p>{cat.count} Courses</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;