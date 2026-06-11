import React, { useEffect, useState } from "react";
import { getInstructors } from "../../api/instructorsApi";
import { useNavigate } from "react-router-dom";
import "./InstructorsPage.css";

const InstructorsPage = () => {
const navigate = useNavigate(); // ✅ FIX

  const [instructors, setInstructors] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const fetchData = async (pageNumber) => {
    try {
      const res = await getInstructors(pageNumber);

      setInstructors(res.data.results || []);

      // pagination handle
      setTotalPages(Math.ceil(res.data.count / 10));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="instructor-wrapper">

      <h2>👨‍🏫 Our Instructors</h2>

      <div className="instructor-grid">

        {instructors.map((ins) => (
          <div className="instructor-card" key={ins.id}>
            <h3>{ins.name}</h3>

            <p>{ins.bio?.slice(0, 80)}...</p>

            <div className="meta">
              <span>📚 {ins.courses_count || 0} Courses</span>
            </div>

          <button onClick={() => navigate(`/instructors/${ins.id}`)}>
  View Profile
</button>

          </div>
        ))}

      </div>

      {/* PAGINATION */}
     <div className="pagination">

  <button
    className="page-btn"
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
  >
    ← Previous
  </button>

  <div className="page-number">
    <span>{page}</span>
    <small>of {totalPages}</small>
  </div>

  <button
    className="page-btn"
    disabled={page === totalPages}
    onClick={() => setPage(page + 1)}
  >
    Next →
  </button>

</div>

    </div>
  );
};

export default InstructorsPage;