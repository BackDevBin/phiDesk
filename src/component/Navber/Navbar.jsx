import React, { useState } from "react";
import "./Navbar.css";
import {
  LuBriefcaseBusiness,
  LuChevronDown,
  LuMenu,
  LuX,
} from "react-icons/lu";
import logo from "../../assets/phidesk_logo.svg";
import { BsClipboardData } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";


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
        <a href="/"><img
          src={logo}
          alt="phidesk"
        /></a>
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
          NAVIGATION Link
      ========================== */}
      <div className={`navbar-items ${isOpen ? "mobile-open" : ""}`}>

        {/* =========================
            HOME
        ========================== */}

         <div className="nav-dropdown">
          <a href="/" className="nav-link" onClick={closeMobileMenu}>
            <span>HOME</span>
          </a>
        </div>


        {/* =========================
            SERVICES
        ========================== */}
        <div className="nav-dropdown">
          {/* Desktop Link */}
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
              "--dropdown-left": "-180px",
            }}
          >
            <div className="icon-container flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="icon-bg bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <LuBriefcaseBusiness size={18} />
              </div>

              <div className="menu-item">
                <a href="/virtual-assistant">Virtual Assistant</a>
              </div>
            </div>

            <div className="icon-container flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="icon-bg bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <BsClipboardData size={18}/>
              </div>

              <div className="menu-item">
                <a href="/legal">Data and Leads</a>
              </div>
            </div>

            <div className="icon-container flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="icon-bg bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <CgWebsite size={18} />
              </div>

              <div className="menu-item">
                <a href="/construction">Web Design</a>
              </div>
            </div>

            <div className="icon-container flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="icon-bg bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <CgWebsite size={18} />
              </div>

              <div className="menu-item">
                <a href="/construction">AI Automation</a>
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
            <a href="/services" onClick={closeMobileMenu}>
              Virtual Assistant
            </a>

            <a href="/services" onClick={closeMobileMenu}>
              Data and Leads
            </a>

            <a href="/services" onClick={closeMobileMenu}>
              Web Design
            </a>

            <a href="/services" onClick={closeMobileMenu}>
              AI Automation
            </a>
          </div>
        </div>


        {/* =========================
            ABOUT
        ========================== */}

         <div className="nav-dropdown">
          <a href="/about" className="nav-link" onClick={closeMobileMenu}>
            <span>ABOUT</span>
          </a>
        </div>

    
       

        {/* =========================
            CONTACT
        ========================== */}
        <a href="#contact" className="nav-link" onClick={closeMobileMenu}>
          CONTACT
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
