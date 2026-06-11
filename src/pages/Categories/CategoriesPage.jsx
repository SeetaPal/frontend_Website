import React, { useEffect, useState } from "react";
import { getCategories } from "../../api/categoryApi";
import CategoryCard from "../../components/AllCard/CategoryCard";
import "./CategoriesPage.css";

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const fetchData = async (pageNo) => {
    try {
      const res = await getCategories(pageNo);

      setCategories(res.data.results || []);
      setTotalPages(Math.ceil(res.data.count / 9));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="categories-page">

      {/* Header */}
      <div className="categories-header">
        <h1 className="categories-title">
          Explore Categories
        </h1>

        <p className="categories-subtitle">
          Discover top categories and start learning from
          industry experts.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="categories-grid">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination-container">

        <button
          className="pagination-arrow"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ←
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={`page-number ${
              page === index + 1
                ? "active-page"
                : ""
            }`}
            onClick={() => setPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          className="pagination-arrow"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          →
        </button>

      </div>

    </div>
  );
};

export default CategoriesPage;