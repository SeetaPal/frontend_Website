

import React from "react";
import "./Testimonials.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import user1 from "../../assets/images/course1.jpg";
import user2 from "../../assets/images/course2.jpg";
import user3 from "../../assets/images/course3.jpg";
import user4 from "../../assets/images/course4.jpg";

const testimonials = [
  {
    image: user1,
    name: "John Smith",
    role: "UI Designer",
    review:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor.",
  },
  {
    image: user2,
    name: "Sarah Taylor",
    role: "Developer",
    review:
      "Excellent platform with amazing instructors and practical learning.",
  },
  {
    image: user3,
    name: "David Lee",
    role: "Graphic Designer",
    review: "Highly recommended for beginners and professionals alike.",
  },
  {
    image: user4,
    name: "Emily Watson",
    role: "Marketing Expert",
    review: "Best online learning experience I've ever had.",
  },
];

const Testimonials = () => {
  return (
    <section className="eduTesti-testimonial-section">
      {/* LEFT */}
      <div className="eduTesti-testimonial-left">
        <span className="eduTesti-testimonial-tag">TESTIMONIALS</span>

        <h2>
          What Our Students
          <br />
          Have To Say
        </h2>

        <p>
          Lorem ipsum dolor sit amet consectur adipiscing elit sed eiusmod
          tempor incididunt labore dolore.
        </p>

        <button className="eduTesti-view-btn">View All</button>
      </div>

      {/* RIGHT */}
      <div className="eduTesti-testimonial-right">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1.3}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            768: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="eduTesti-testimonial-card">
                <div className="eduTesti-testimonial-user">
                  <div className="eduTesti-student-img-box">
                    <img src={item.image} alt={item.name} />

                    <div className="eduTesti-quote-circle">❞</div>
                  </div>
                </div>

                <p className="eduTesti-review-text">{item.review}</p>

                <div className="eduTesti-stars">★★★★★</div>

                <div className="eduTesti-user-info">
                  <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;