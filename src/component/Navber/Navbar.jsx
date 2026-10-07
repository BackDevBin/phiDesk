import React, { useState } from "react";
import "./Navbar.css";
import {
  LuBriefcaseBusiness,
  LuChevronDown,
  LuMenu,
  LuX,
} from "react-icons/lu";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMobileDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeMobileMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav className="navbar">
      {/* =========================
          LOGO
      ========================== */}
      <div className="navbar-logo">
        <img
          src="https://belaysolutions.com/hubfs/Belay%20Brand/Primary-Logo-Positive.png"
          alt="Belay"
        />
      </div>

      {/* =========================
          MOBILE MENU BUTTON
      ========================== */}
      <div className="mobile-menu-btn">
        <button
          type="button"
          onClick={() => {
            setIsOpen(!isOpen);
            setActiveDropdown(null);
          }}
          aria-label="Toggle menu"
        >
          {isOpen ? <LuX size={28} /> : <LuMenu size={28} />}
        </button>
      </div>

      {/* =========================
          NAVIGATION
      ========================== */}
      <div className={`navbar-items ${isOpen ? "mobile-open" : ""}`}>
        {/* =========================
            SERVICES
        ========================== */}
        <div className="nav-dropdown">
          {/* Desktop Link / Mobile Button */}
          <a href="/services" className="nav-link desktop-nav-link">
            <span>SERVICES</span>
            <LuChevronDown className="chevron-icon" size={18} />
          </a>

          {/* Mobile Trigger */}
          <button
            type="button"
            className="nav-link mobile-dropdown-btn"
            onClick={() => toggleMobileDropdown("services")}
          >
            <span>SERVICES</span>

            <LuChevronDown
              className={`chevron-icon ${
                activeDropdown === "services" ? "mobile-chevron-open" : ""
              }`}
              size={18}
            />
          </button>

          {/* =========================
              DESKTOP DROPDOWN
          ========================== */}
          <div
            className="dropdown-menu desktop-dropdown"
            style={{
              "--dropdown-left": "-40px",
            }}
          >
            <div className="flex gap-2 hover:bg-gray-200 rounded-lg p-4">
              <div className="bg-green-600 rounded-lg p-2 w-10 h-10 text-white">
                <LuBriefcaseBusiness size={22} />
              </div>

              <div className="menu-item">
                <a href="/services/assistant">Assistant Solution</a>

                <p className="max-w-56 text-gray-700">
                  Your Personal Assistant keeps life running
                </p>
              </div>
            </div>

            <div className="flex gap-2 hover:bg-gray-200 rounded-lg p-4">
              <div className="bg-green-600 rounded-lg p-2 w-10 h-10 text-white">
                <LuBriefcaseBusiness size={22} />
              </div>

              <div className="menu-item">
                <a href="/services/financial">Financial Solution</a>

                <p className="max-w-56 text-gray-600">
                  Your Personal Assistant keeps life running
                </p>
              </div>
            </div>
          </div>

          {/* =========================
              MOBILE SUBMENU
          ========================== */}
          <div
            className={`mobile-submenu ${
              activeDropdown === "services" ? "show" : ""
            }`}
          >
            <a href="/services/assistant" onClick={closeMobileMenu}>
              Assistant Solution
            </a>

            <a href="/services/financial" onClick={closeMobileMenu}>
              Financial Solution
            </a>
          </div>
        </div>

        {/* =========================
            INDUSTRIES
        ========================== */}
        <div className="nav-dropdown">
          {/* Desktop Link */}
          <a href="/industries" className="nav-link desktop-nav-link">
            <span>INDUSTRIES</span>

            <LuChevronDown className="chevron-icon" size={18} />
          </a>

          {/* Mobile Trigger */}
          <button
            type="button"
            className="nav-link mobile-dropdown-btn"
            onClick={() => toggleMobileDropdown("industries")}
          >
            <span>INDUSTRIES</span>

            <LuChevronDown
              className={`chevron-icon ${
                activeDropdown === "industries" ? "mobile-chevron-open" : ""
              }`}
              size={18}
            />
          </button>

          {/* =========================
              DESKTOP DROPDOWN
          ========================== */}
          <div
            className="dropdown-menu desktop-dropdown"
            style={{
              "--dropdown-left": "-180px",
            }}
          >
            <div className="icon-container flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="icon-bg bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <LuBriefcaseBusiness size={18} />
              </div>

              <div className="menu-item">
                <a href="/industries/healthcare">Healthcare</a>
              </div>
            </div>

            <div className="icon-container flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="icon-bg bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <LuBriefcaseBusiness size={18} />
              </div>

              <div className="menu-item">
                <a href="/industries/legal">Legal</a>
              </div>
            </div>

            <div className="icon-container flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="icon-bg bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <LuBriefcaseBusiness size={18} />
              </div>

              <div className="menu-item">
                <a href="/industries/construction">Construction</a>
              </div>
            </div>
          </div>

          {/* =========================
              MOBILE SUBMENU
          ========================== */}
          <div
            className={`mobile-submenu ${
              activeDropdown === "industries" ? "show" : ""
            }`}
          >
            <a href="/industries/healthcare" onClick={closeMobileMenu}>
              Healthcare
            </a>

            <a href="/industries/legal" onClick={closeMobileMenu}>
              Legal
            </a>

            <a href="/industries/construction" onClick={closeMobileMenu}>
              Construction
            </a>
          </div>
        </div>

        {/* =========================
            RESOURCES
        ========================== */}
        <div className="nav-dropdown">
          <a href="/resources" className="nav-link" onClick={closeMobileMenu}>
            <span>RESOURCES</span>

            <LuChevronDown className="chevron-icon" size={18} />
          </a>
        </div>

        {/* =========================
            JOBS
        ========================== */}
        <a href="/jobs" className="nav-link" onClick={closeMobileMenu}>
          JOBS
        </a>

        {/* =========================
            MOBILE START BUTTON
        ========================== */}
        <div className="start-container">
          <button className="start-button">START HERE</button>
        </div>
      </div>

      {/* =========================
          DESKTOP START BUTTON
      ========================== */}
      <div className="navbar-action">
        <button className="start-button">START HERE</button>
      </div>
    </nav>
  );
}

export default Navbar;
