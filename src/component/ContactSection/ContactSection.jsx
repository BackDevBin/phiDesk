
import React, { useState } from "react";
import "./ContactSection.css";

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      setIsSubmitting(true);
      setStatus("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message.");
      }

      setStatus("success");
      form.reset();

    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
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
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Full name"
                  maxLength="100"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Email"
                  maxLength="254"
                  required
                  disabled={isSubmitting}
                />
              </div>

            </div>

            <br />

            <div className="form-group">
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Subject"
                maxLength="200"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group message-group">
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message..."
                rows="2"
                maxLength="5000"
                required
                disabled={isSubmitting}
              />
            </div>

            <p className="form-disclaimer">
              By clicking SUBMIT you agree to phiDESK's Terms of
              Service and the use of personal data as explained in
              phiDESK's Privacy Policy.
            </p>

            <div className="form-submit">
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "SENDING..." : "SUBMIT"}
              </button>
            </div>

            {status === "success" && (
              <p role="status" style={{ color: "green", marginTop: "15px" }}>
                Thank you! Your message has been sent successfully.
              </p>
            )}

            {status === "error" && (
              <p role="alert" style={{ color: "red", marginTop: "15px" }}>
                Something went wrong. Please try again later.
              </p>
            )}

          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
