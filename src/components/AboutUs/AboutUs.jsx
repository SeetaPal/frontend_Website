

import React from "react";
import "./AboutUs.css";

import about01 from "../../assets/images/about01.webp";
import AboutImage from "../../assets/images/AboutImage-2.png";

const AboutUs = () => {
  return (
    <section className="ebAbout-section">

      <div className="ebAbout-container">

        {/* Left Side */}
        <div className="ebAbout-media">

          <img
            src={about01}
            alt="about"
            className="ebAbout-img"
          />

          {/* Video Thumbnail */}
          <div className="ebAbout-video-overlay">
            <img src={AboutImage} alt="video" />

            <button className="ebAbout-play-btn">
              ▶
            </button>
          </div>

          {/* Award Card */}
          <div className="ebAbout-award-card">
            <div className="ebAbout-award-left">
              🏆
            </div>

            <div className="ebAbout-award-text">
              <h3>29+</h3>
              <p>Wonderful Awards</p>
            </div>
          </div>

        </div>

        {/* Right Side */}
        <div className="ebAbout-right">

          <span className="ebAbout-tag">ABOUT US</span>

          <h2 className="ebAbout-title">
            Learn & Grow Your Skills From{" "}
            Anywhere
          </h2>

          <p className="ebAbout-desc">
            Lorem ipsum dolor sit amet consectur adipiscing elit sed eiusmod ex tempor
            incididunt labore dolore magna aliquaenim minim veniam quis nostrud
            exercitation ullamco laboris.
          </p>

          <div className="ebAbout-features">

            <div className="ebAbout-feature-item">
              <span className="ebAbout-tick">✔</span>
              Skilled Instructors
            </div>

            <div className="ebAbout-feature-item">
              <span className="ebAbout-tick">✔</span>
              Lifetime Access
            </div>

            <div className="ebAbout-feature-item">
              <span className="ebAbout-tick">✔</span>
              Certificate After Completion
            </div>

          </div>

          <button className="ebAbout-btn">
            Discover More
          </button>

        </div>

      </div>
    </section>
  );
};

export default AboutUs;