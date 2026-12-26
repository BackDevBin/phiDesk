
import React from "react";
import "./ServiceHeading.css";
import { LuChevronRight } from "react-icons/lu";

const ServiceHeading = ({
  title,
  description,
  image,
  buttonText
}) => {
  return (
    <div
      className="service-heading"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="service-heading-overlay">
        <div className="service-heading-content">
          <h2>{title}</h2>
          <p>{description}</p>
          <a href="#hire" className="hero-btn">
                      {buttonText}
                      <span><LuChevronRight /></span>
                    </a>
        </div>
      </div>
    </div>
  );
};

export default ServiceHeading;
