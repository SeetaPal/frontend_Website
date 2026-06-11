

import React from "react";
import "./Cta.css";

import shape1 from "../../assets/images/shape-36-1.png";
import shape2 from "../../assets/images/shape-06.png";
import shape3 from "../../assets/images/shape-37.png";
import ctaBg from "../../assets/images/cta-bg-imgae-07.png";

const CTA = () => {
  return (
    <section className="eduCta-cta-section">
      <div
        className="eduCta-cta-wrapper"
        style={{
          backgroundImage: `url(${ctaBg})`,
        }}
      >
        {/* Inside Shapes */}
        <img src={shape1} className="eduCta-cta-inner-shape eduCta-shape-top" />
        <img src={shape2} className="eduCta-cta-inner-shape eduCta-shape-left" />
        <img src={shape3} className="eduCta-cta-inner-shape eduCta-shape-bottom" />

        {/* LEFT */}
        <div className="eduCta-cta-item">
          <h5>Join Our Newsletter</h5>
          <h3>
            <a href="#">Get Latest Updates</a>
          </h3>
        </div>

        {/* CENTER */}
        <div className="eduCta-cta-center">
          <span>or</span>
        </div>

        {/* RIGHT */}
        <div className="eduCta-cta-item">
          <h5>Email Us</h5>
          <h3>
            <a href="#">support@example.com</a>
          </h3>
        </div>
      </div>
    </section>
  );
};

export default CTA;