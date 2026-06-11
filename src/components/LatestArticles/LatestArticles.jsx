

import React from "react";
import "./LatestArticles.css";
import { FaArrowRight } from "react-icons/fa";

import blog1 from "../../assets/images/course10.jpg";
import blog2 from "../../assets/images/course11.jpg";
import blog3 from "../../assets/images/course8.jpg";

const articles = [
  {
    id: 1,
    image: blog1,
    category: "Science",
    title: "Crafting Effective Learning Guide Line",
    date: "15 Nov, 2023",
    comments: "Com 0",
    featured: false,
  },
  {
    id: 2,
    image: blog2,
    category: "Development",
    title: "How To Build Modern Learning Platforms For Students",
    date: "20 Nov, 2023",
    comments: "Com 3",
    featured: true,
  },
  {
    id: 3,
    image: blog3,
    category: "Design",
    title: "Best UI Design Principles For Education",
    date: "25 Nov, 2023",
    comments: "Com 5",
    featured: false,
  },
];

function LatestArticles() {
  return (
    <section className="articlesSection">

      <span className="articlesTag">
        LATEST ARTICLES
      </span>

      <h2 className="articlesTitle">
        Get News With EduBlink
      </h2>

      <div className="articlesGrid">

        {articles.map((article) => (
          <div
            key={article.id}
            className={`articleCard ${article.featured ? "articleCard--featured" : ""}`}
          >
            <div className="articleImageWrap">
              <img src={article.image} alt={article.title} />
            </div>

            <div className="articleContent">

              <span className="articleCategory">
                {article.category}
              </span>

              <h3 className="articleHeading">
                {article.title}
              </h3>

              <div className="articleMeta">
                <span>📅 {article.date}</span>
                <span>💬 {article.comments}</span>
              </div>

              <p>
                Consectetur adipisicing elit,
                sed do eiusmod tempor incididunt
                ut labore et dolore magna aliqua.
              </p>

              <div className="articleArrow">
                <FaArrowRight />
              </div>

            </div>
          </div>
        ))}

      </div>

    </section>
  );
}

export default LatestArticles;