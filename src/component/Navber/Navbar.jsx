import React, { useState } from "react";
import "./Navbar.css";
import {
  LuBriefcaseBusiness,
  LuChevronDown,
  LuChevronUp,
} from "react-icons/lu";
import Services from "./NavItem/Services";

function Navbar() {
  const [hovered, setHovered] = useState(null);

  return (
    <nav className="nav-font bg-[#00283A] px-8 py-2 flex justify-around items-center">
      <div>
        <img
          src="https://belaysolutions.com/hubfs/Belay%20Brand/Primary-Logo-Positive.png"
          alt="Belay"
          className="w-28"
        />
      </div>

      <div className="flex gap-10 text-gray-300 text-[12px] font-light tracking-[0.2em]">
        <div
          className="relative"
          onMouseEnter={() => setHovered("services")}
          onMouseLeave={() => setHovered(null)}
        >
          <a href="/services">
            <span>SERVICES</span>{" "}
            {hovered === "services" ? (
              <LuChevronUp size={18} />
            ) : (
              <LuChevronDown size={18} />
            )}
          </a>

          {hovered === "services" && (
            <div className="absolute left-0 mt-2 w-lg rounded-lg bg-white shadow-lg border border-gray-100 p-8 flex">
              <div className="flex hover:bg-gray-100 rounded-lg ">
                <div className="bg-green-700 rounded-lg p-3">
                  <LuBriefcaseBusiness size={22} />
                </div>
                <div className="px-4 py-3">
                  <a
                    href="/services/assistant"
                    className="block text-sm text-gray-700"
                  >
                    Assistant Solution
                  </a>
                  <p className="max-w-48">
                    Your Personal Assistant keeps your professional life running
                    smoothly
                  </p>
                </div>
              </div>

              <a
                href="/services/financial"
                className="block px-4 py-3 text-sm text-gray-700 "
              >
                Financial Solution
              </a>
            </div>
          )}
        </div>

        <a
          href="/industries"
          onMouseEnter={() => setHovered("industries")}
          onMouseLeave={() => setHovered(null)}
        >
          <span>INDUSTRIES</span>{" "}
          {hovered === "industries" ? (
            <LuChevronUp size={18} />
          ) : (
            <LuChevronDown size={18} />
          )}
        </a>

        <a
          href="/resources"
          onMouseEnter={() => setHovered("resources")}
          onMouseLeave={() => setHovered(null)}
        >
          <span>RESOURCES</span>{" "}
          {hovered === "resources" ? (
            <LuChevronUp size={18} />
          ) : (
            <LuChevronDown size={18} />
          )}
        </a>

        <a href="/jobs">JOBS</a>
      </div>

      <div>
        <button className="rounded-full bg-green-400 hover:bg-green-500 px-5 py-2 text-[13px] font-[600] tracking-[0.1em] text-white">
          START HERE
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
