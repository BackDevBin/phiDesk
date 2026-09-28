import React, { useState } from "react";
import "./Navbar.css";
import { LuChevronDown, LuChevronUp } from "react-icons/lu";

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
        <a
          href="/services"
          onMouseEnter={() => setHovered("services")}
          onMouseLeave={() => setHovered(null)}
        >
          <span>SERVICES</span>{" "}
          {hovered === "services" ? (
            <LuChevronUp size={18} />
          ) : (
            <LuChevronDown size={18} />
          )}
        </a>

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
