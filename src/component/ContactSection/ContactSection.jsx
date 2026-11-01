import React from "react";
import "./ContactSection.css";

const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-heading">
          <h2>
            Getting Started Is The Easiest
            <br />
            Thing You'll Do Today
          </h2>
        </div>

        <div className="contact-form-card">
          <div className="form-title">
            <h3>Ready to make a move?</h3>
            <p>Tell us about yourself in the form below.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name*</label>
                <input id="firstName" type="text" required />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name*</label>
                <input id="lastName" type="text" required />
              </div>
            </div>

            <div className="form-group email-group">
              <label htmlFor="email">Email Address*</label>
              <input id="email" type="email" required />
            </div>

            <p className="form-disclaimer">
              By clicking NEXT STEP you agree to BELAY's Terms of Service and
              the use of personal data as explained in BELAY's Privacy Policy.
            </p>

            <div className="form-submit">
              <button type="submit">NEXT</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
