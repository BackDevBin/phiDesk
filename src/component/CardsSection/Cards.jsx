import React from "react";
import "./Cards.css";

import {
  LuUser,
  LuHeadphones,
  LuArrowRight,
  LuBriefcaseBusiness,
} from "react-icons/lu";

function Cards() {
  const cards = [
    {
      id: 1,
      icon: LuUser,
      title: "Assistant Solutions",
      description: "Your dedicated partner for everyday business needs.",
      buttonText: "Find Your Strategic Partner",
    },
    {
      id: 2,
      icon: LuBriefcaseBusiness,
      title: "Administrative Support",
      description: "Keep your business organized and running smoothly.",
      buttonText: "Explore Administrative Support",
    },
    {
      id: 3,
      icon: LuHeadphones,
      title: "Customer Support",
      description: "Give your customers the support they deserve.",
      buttonText: "Explore Customer Support",
    },
  ];

  return (
    <div className="card-container">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="card" key={card.id}>
            <div className="card-gradient-bar"></div>
            <div className="card-content">
              <div className="icon-bg ">
                <Icon />
              </div>

              <h3>{card.title}</h3>

              <p>{card.description}</p>

              <div className="button-shape">
                {card.buttonText} <LuArrowRight />{" "}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Cards;
