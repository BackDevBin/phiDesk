import React from "react";
import { LuBriefcaseBusiness } from "react-icons/lu";

function ServiceItem() {
  return (
    <div className="dropdown-menu">
      <div className="flex gap-4 hover:bg-gray-100 rounded-lg p-4">
        <div className="bg-green-600 rounded-lg p-3 w-12 h-12 text-white">
          <LuBriefcaseBusiness size={22} />
        </div>
        <div className="menu-item">
          <a href="/services/assistant">Assistant Solution</a>
          <p className="max-w-56 text-gray-700">
            Your Personal Assistant keeps life running
          </p>
        </div>
      </div>
    </div>
  );
}

export default ServiceItem;
