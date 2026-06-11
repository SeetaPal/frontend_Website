import React from "react";
import "./CounterSection.css";

import {
  FaBookOpen,
  FaChalkboardTeacher,
  FaCertificate,
  FaUsers,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaBookOpen />,
    number: "3020",
    title: "Online Courses",
  },
  {
    icon: <FaChalkboardTeacher />,
    number: "Top",
    title: "Instructors",
  },
  {
    icon: <FaCertificate />,
    number: "Online",
    title: "Certifications",
  },
  {
    icon: <FaUsers />,
    number: "6000",
    title: "Membership",
  },
];

const CounterSection = () => {
  return (
    <section className="counter-section">
      <div className="counter-container">
        {stats.map((item, index) => (
          <div className="counter-card" key={index}>
            <div className="counter-icon">
              {item.icon}
            </div>

            <div className="counter-content">
              <h2>{item.number}</h2>
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CounterSection;