import React from "react";
import "./Hero.css";
import heroBg from "../../assets/hero-bg.png";
import personImage from "../../assets/person.png";

const notifications = [
  {
    title: "Executive Assistant",
    text: "Updated board deck is in your inbox. I summarized page 6 for you.",
  },
  {
    title: "Executive Assistant",
    text: "Your flight's rebooked. Luggage still en route.",
  },
  {
    title: "Executive Assistant",
    text: "Dinner reservation at 7:30. Flowers delivered to wife.",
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
            Right Hire.
            <br />
            Right Now.
          </h1>

          <p>U.S. based partners who help you stay ahead.</p>

          <a href="#hire" className="hero-btn">
            Find Your Right Hire
            <span>›</span>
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
                <h3>John Doe</h3>
                <p>2 hours ago</p>
              </div>
            </div>

            <p className="post-content">
              This is a simple post card with some content.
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
