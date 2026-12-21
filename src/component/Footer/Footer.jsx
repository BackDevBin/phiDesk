import React from "react";

import "./Footer.css";
import logo from "../../assets/phidesk_logo.svg";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-about">
            <div className="footer-logo"> <img src={logo} alt="phidesk" /> </div>
            <h2>Outsource Tasks. Keep Growth.</h2>
            <p>We handle the repetitive, detail-heavy tasks so you can focus on scaling your business. Made with love from the phiDESK team.</p>
            
          </div>

          <div className="footer-links">
            <a href="#virtual-assistants">Virtual Assistants</a>
            <a href="#data-leads">Data and Leads</a>
            <a href="#web-design">Web Design</a>
            <a href="#get-started">AI Automation</a>
          </div>

          <div className="footer-links">
            <a href="#blog">Read Our Blog</a>
            <a href="/about">Our PhiDesk Team</a>
            <a href="/about">Our Company</a>
            <a href="#career">Career</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>
  © 2026 phiDESK.{" "}
  <a href="/privacy-policy">Privacy</a> | {" "}
  <a href="/terms-and-conditions"> Terms & Conditions </a> | {" "}
  <a href="/diversity-inclusion"> Diversity & Inclusion</a>
</p>

          <div className="footer-socials">
            <a href="#linkedin" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M8 10v7M8 7.5v.1M12 17v-7h3v1
                  c1-2 4-1 4 2v4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </a>

            <a href="#facebook" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M14 20v-8h3l.5-3H14V7.5
                  c0-1 .4-1.5 1.5-1.5H18V3.5
                  C17.5 3.3 16.5 3 15 3
                  c-3 0-4 1.8-4 4.2V9H9v3h2v8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a href="#instagram" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>

            <a href="mailto:info@example.com" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="2"
                  y="4"
                  width="20"
                  height="16"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m3 6 9 7 9-7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
