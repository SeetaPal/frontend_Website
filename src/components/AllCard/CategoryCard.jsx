import React from "react";
import { useNavigate } from "react-router-dom";
import "./CategoryCard.css";

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  return (
    <div className="category-card">

      {/* IMAGE */}
      <div className="card-image">
        <img
          src={`http://127.0.0.1:8000${category.image}`}
          alt={category.name}
        />

        <div className="badge">Popular</div>
      </div>

      {/* BODY */}
      <div className="card-body">
        <h3>{category.title}</h3>
        <p>{category.description}</p>

        <div className="card-meta">
          <span>⭐ {category.rating}</span>
          <span>👨‍🎓 {category.students}</span>
        </div>

        <div className="price">₹ {category.price}</div>

        {/* BUTTON */}
        <button
          className="card-btn"
          onClick={() => navigate(`/category/${category.id}`)}
        >
          View Details
        </button>

      </div>
    </div>
  );
};

export default CategoryCard;