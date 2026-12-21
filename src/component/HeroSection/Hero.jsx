import React from "react";
import "./Hero.css";
import heroBg from "../../assets/hero_shadow.jpg";
import personImage from "../../assets/person.png";
import { LuChevronRight } from "react-icons/lu";

const notifications = [
  {
    title: "Virtual Assistant",
    text: "Database updated. Records cleaned, verified, and organized.",
  },
  {
    title: "Digital Marketing",
    text: "Campaign launched. Performance report is ready for review.",
  },
  {
    title: "Customer Support",
    text: "Customer requests resolved. Follow-ups have been scheduled.",
  },
];

function Hero() {
  return (
    <section className="hero" style={{ "--hero-bg": `url(${heroBg})` }}>
      {/* Background */}
      <div className="hero-bg" />

      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <h1>
            Outsource Tasks.
            <br />
            Keep Growth.
          </h1>

          <p>We handle the repetitive, detail-heavy tasks so you can focus on scaling your business.</p>

          <a href="#hire" className="hero-btn">
            Hire Your Team
            <span><LuChevronRight /></span>
          </a>
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          {/* Post Card */}
          <div className="post-card visual-post">
            <div className="post-header">
              <img
                className="avatar"
                src="https://i.pravatar.cc/100?img=12"
                alt="John Doe"
              />

              <div>
                <h3>Tishan</h3>
                <p>2 hours ago</p>
              </div>
            </div>

            <p className="post-content">
              Website redesign completed, ready for review.
            </p>

            <img
              className="post-image"
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
              alt="Post"
            />
          </div>

          {/* Notification Cards */}
          <div className="notifications visual-item">
            {notifications.map((item, index) => (
              <div className="notification" key={index}>
                <div className="notification-header">
                  <div className="notification-icon">⟳</div>

                  <strong>{item.title}</strong>

                  <span>now</span>
                </div>

                <p>{item.text}</p>
              </div>
            ))}
          </div>

          {/* Person */}
          <div className="person-wrapper">
            <div className="person-circle">
              <img src={personImage} alt="Executive Assistant" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
