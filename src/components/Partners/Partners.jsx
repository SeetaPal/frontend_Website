

import React from "react";
import "./Partners.css";

import brand1 from "../../assets/images/brand-01.png";
import brand2 from "../../assets/images/brand-02.png";
import brand3 from "../../assets/images/brand-03.png";
import brand4 from "../../assets/images/brand-04.png";
import brand5 from "../../assets/images/brand-05.png";
import brand6 from "../../assets/images/brand-06.png";
import brand7 from "../../assets/images/brand-07.png";
import brand8 from "../../assets/images/brand-08.png";

const partners = [
  { id: 1, logo: brand1 },
  { id: 2, logo: brand2 },
  { id: 3, logo: brand3 },
  { id: 4, logo: brand4 },
  { id: 5, logo: brand5 },
  { id: 6, logo: brand6 },
  { id: 7, logo: brand7 },
  { id: 8, logo: brand8 },
];

const Partners = () => {
  return (
    <section className="partnerSection">
      <div className="partnerContainer">

        {/* LEFT */}
        <div className="partnerLeft">
          <span className="partnerSubTitle">OUR PARTNERS</span>

          <h2 className="partnerTitle">
            Learn with Our <span>Partners</span>
          </h2>

          <p className="partnerDesc">
            Lorem ipsum dolor sit amet consectur adipiscing elit sed eiusmod
            tempor incididunt ut labore.
          </p>
        </div>

        {/* RIGHT */}
        <div className="partnerGrid">
          {partners.map((item) => (
            <div className="partnerCard" key={item.id}>
              <img src={item.logo} alt="partner" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Partners;