
import React from "react";
import "./Cards.css";

import virtual_logo from "../../assets/Virtual_Assistant.png";
import data_logo from "../../assets/Data_and_Leads.png";
import ui_logo from "../../assets/ui_design.png";
import ai_logo from "../../assets/ai.png";

import { LuArrowRight } from "react-icons/lu";

function Cards() {
  const cards = [
    {
      id: 1,
      icon: virtual_logo,
      title: "Virtual Assistant",
      description:
        "We handle your emails, calendar, and daily admin work so you can spend your time growing your business.",
      buttonText: "Get Admin Support",
    },
    {
      id: 2,
      icon: data_logo,
      title: "Data and Leads",
      description:
        "We find, check, and organize accurate lead data so your team can start reaching real prospects right away.",
      buttonText: "Get Quality Leads",
    },
    {
      id: 3,
      icon: ui_logo,
      title: "Web Design",
      description:
        "We build fast, mobile-friendly websites that earn trust and turn more of your visitors into paying customers.",
      buttonText: "Build My Website",
    },

     {
      id: 4,
      icon: ai_logo,
      title: "AI Automation",
      description:
        "We set up simple AI tools that handle repeat tasks for you, saving hours and cutting down on mistakes.",
      buttonText: "Automate My Work",
    },

  ];

  return (
    <div className="card-container">
      {cards.map((card) => (
        <div className="card" key={card.id}>
          <div className="card-gradient-bar"></div>

          <div className="card-content">
            <div className="icon-bg">
              <img src={card.icon} alt={card.title} />
            </div>

            <h3>{card.title}</h3>

            <p>{card.description}</p>

            <div className="button-shape">
              {card.buttonText}
              <LuArrowRight />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cards;
