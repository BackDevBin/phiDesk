import React, { useState } from "react";
import "./Navbar.css";
import {
  LuBriefcaseBusiness,
  LuChevronDown,
  LuChevronUp,
} from "react-icons/lu";
import ServiceItem from "./NavItem/ServiceItem";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img
          src="https://belaysolutions.com/hubfs/Belay%20Brand/Primary-Logo-Positive.png"
          alt="Belay"
        />
      </div>

      <div className="navbar-items">
        <div className="nav-dropdown">
          <a href="/services" className="nav-link">
            <span>SERVICES</span>

            <LuChevronDown className="chevron-icon" size={18} />
          </a>

          <div className="dropdown-menu" style={{ "--dropdown-left": "-40px" }}>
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
                <a
                  href="/services/assistant"
                  className="block text-[15]  text-gray-800"
                >
                  Financial Solution
                </a>
                <p className="max-w-56 text-gray-600">
                  Your Personal Assistant keeps life running
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="nav-dropdown">
          <a href="/industries" className="nav-link">
            <span>INDUSTRIES</span>
            <LuChevronDown className="chevron-icon" size={18} />
          </a>

          <div
            className="dropdown-menu"
            style={{ "--dropdown-left": "-180px" }}
          >
            <div className="flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <LuBriefcaseBusiness size={18} />
              </div>
              <div className="menu-item">
                <a href="/services/assistant">Healthcare</a>
              </div>
            </div>

            <div className="flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <LuBriefcaseBusiness size={18} />
              </div>
              <div className="menu-item">
                <a href="/services/assistant">legal</a>
              </div>
            </div>

            <div className="flex gap-4 bg-gray-100 rounded-lg items-center p-3 w-full">
              <div className="bg-red-400 rounded-lg p-2 w-8 h-8 text-white">
                <LuBriefcaseBusiness size={18} />
              </div>
              <div className="menu-item">
                <a href="/services/assistant">Construction</a>
              </div>
            </div>
          </div>
        </div>

        <div className="nav-dropdown">
          <a href="/resources" className="nav-link">
            <span>RESOURCES</span>
            <LuChevronDown className="chevron-icon" size={18} />
          </a>
        </div>

        <a href="/jobs" className="nav-link">
          JOBS
        </a>
      </div>

      <div className="navbar-action">
        <button className="start-button">START HERE</button>
      </div>
    </nav>
  );
}

export default Navbar;
