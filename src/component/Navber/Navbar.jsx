import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="nav-font bg-[#00283A] px-8 py-2 flex justify-around items-center">
      <div>
        <img
          src="https://belaysolutions.com/hubfs/Belay%20Brand/Primary-Logo-Positive.png"
          alt="Belay"
          className="w-28"
        />
      </div>

      <div className="flex gap-10 text-white text-[12px] font-light tracking-[0.2em]">
        <a href="/services">SERVICES</a>
        <a href="/industries">INDUSTRIES</a>
        <a href="/resources">RESOURCES</a>
        <a href="/jobs">JOBS</a>
      </div>

      <div>
        <button className="rounded-full bg-green-500 px-5 py-2 text-[13px] font-[700] tracking-[0.2em] text-white">
          GET STARTED
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
