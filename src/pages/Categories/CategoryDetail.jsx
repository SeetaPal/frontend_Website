import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCategoryById } from "../../api/categoryApi";
import "./CategoryDetail.css";
import { enrollCourse } from "../../api/enrollmentsApi";
import { useNavigate } from "react-router-dom";

const CategoryDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const res = await getCategoryById(id);
      setCategory(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

const handleEnroll = async () => {
  try {
    const res = await enrollCourse(category.id);

    console.log("ENROLL RESPONSE:", res.data);

    alert(res.data.message || "Enrolled Successfully");

    // optional redirect
    navigate("/my-enrollments");

  } catch (err) {
    console.log(err.response?.data || err.message);
    alert(err.response?.data?.message || "Enrollment Failed");
  }
};
  

  if (loading) return <h2 className="loading">Loading...</h2>;

  if (!category) return <h2 className="error">No Category Found</h2>;


  return (
    <div className="detail-container">

      {/* LEFT */}
      <div className="detail-left">
        <img
          src={`http://127.0.0.1:8000${category.image}`}
          alt={category.name}
        />
      </div>

      {/* RIGHT */}
      <div className="detail-right">

        <h1>{category.title}</h1>

        <p className="desc">{category.description}</p>

        <div className="info-box">
          <p>⭐ Rating: {category.rating}</p>
          <p>👨‍🎓 Students: {category.students}</p>
          <p>📚 Lessons: {category.lessons}</p>
          <p>⏱ Duration: {category.duration}</p>
        </div>

        <h2 className="price">₹ {category.price}</h2>

      <button className="btn" onClick={handleEnroll}>
  Enroll Now
</button>

      </div>
    </div>
  );
};

export default CategoryDetail;