
import "./Hero.css";
import heroStudent from "../../assets/images/hero-student.webp";
import instructorImg from "../../assets/images/instructorImg.png";

export default function Hero() {
  return (
    <section className="ebHero-wrapper">
      <div className="ebHero-container">

        {/* LEFT */}
        <div className="ebHero-content">
          <h1 className="ebHero-title">
            <span className="ebHero-highlight">GET 2500+</span>
            <br />
            Best Online Courses <span>From EduBlink</span>
          </h1>

          <p className="ebHero-subtitle">
            Learn from top instructors and upgrade your skills with modern courses.
          </p>

          <button className="ebHero-btn">
            Find Courses →
          </button>
        </div>

        {/* RIGHT */}
        <div className="ebHero-image-area">

          <div className="ebHero-circle-bg"></div>

          <img
            src={heroStudent}
            alt="Student"
            className="ebHero-image"
          />

          {/* floating instructor card */}
          <div className="ebHero-instructor-card">
            <img src={instructorImg} alt="Instructor" />
          </div>

        </div>
      </div>
    </section>
  );
}