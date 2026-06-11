
import React from "react";
import "./Instructors.css";
import { FaShareAlt, FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

import course1 from "../../assets/images/course1.jpg";
import course2 from "../../assets/images/course2.jpg";
import course3 from "../../assets/images/course3.jpg";
import course4 from "../../assets/images/course4.jpg";
import ctaBg1 from "../../assets/images/cta-bg-1.jpg";

function Instructor2() {
  const instructors = [
    { img: course1, name: "Jane Seymour" },
    { img: course2, name: "Edward Norton" },
    { img: course3, name: "Penelope Cruz" },
    { img: course4, name: "John Travolta" },
  ];

  return (
    <>
      <div className="eduInst2-instructor2-page">
        {/* Heading (same structure, just renamed class) */}

        <div className="eduInst2-instructor-heading2">
          <h2>INSTRUCTORS</h2>
          <p>Course Instructors</p>
        </div>

        {/* GRID */}
        <div className="eduInst2-instructor2-grid">
          {instructors.map((item, index) => (
            <div className="eduInst2-instructor2-item" key={index}>
              {/* IMAGE */}
              <div className="eduInst2-instructor2-img-box">
                <img src={item.img} alt="instructor" />

                {/* SHARE */}
                <div className="eduInst2-instructor2-share">
                  <i className="fas fa-share-alt"></i>

                  <div className="eduInst2-instructor2-share-icons">
                    <i className="fab fa-facebook-f"></i>
                    <i className="fab fa-twitter"></i>
                    <i className="fab fa-linkedin-in"></i>
                  </div>
                </div>
              </div>

              {/* TEXT */}
              <h1>{item.name}</h1>
              <p className="eduInst2-role">UI Designer</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section
      className="eduInst2-instructor-cta-section"
      style={{ backgroundImage: `url(${ctaBg1})` }}
    >
      <div className="eduInst2-instructor-cta-overlay">
        
        <h4 className="eduInst2-instructor-cta-subtitle">
  Get Your Quality Skills <span>Certificate</span>
</h4>

        <h2 className="eduInst2-instructor-cta-title">
Through EduBlink        </h2>

        <button className="eduInst2-instructor-cta-button">
          Join Now <span className="arrow">→</span>
        </button>

      </div>
    </section>
    </>
  );
}

export default Instructor2;