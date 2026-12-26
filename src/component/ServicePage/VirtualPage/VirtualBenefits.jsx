
import React from "react";

import timing from "../../../assets/timing.png";
import results from "../../../assets/results.png";
import opportunity from "../../../assets/opportunity.png";

import "./VirtualBenefits.css";

const benefits = [
  {
    id: 1,
    image: timing,
    title: "Time",
    paragraphs: [
      "Is your inbox completely out of control? Does your to-do list feel never-ending? Ever find yourself going to bed so late you've considered pulling an all-nighter?",

      "Stop burning the candle at both ends before you crash and burn – still holding that candle all by your lonesome.",

      "A VA will make sure your walls aren't fluorescent Post-it Note mosaics anymore."
    ]
  },
  {
    id: 2,
    image: opportunity,
    title: "Opportunities",
    paragraphs: [
      <>Your business is growing. And <i>fast.</i></>,

      "But if you've had to turn away new clients because you have too much to do and not enough time or help, it's time to get help.",

      "A VA can handle all the day-to-day tasks so you can get back to doing what only you can do: growing your business."
    ]
  },
  {
    id: 3,
    image: results,
    title: "Results",
    paragraphs: [
      "Are you brimming with new ideas – but can never bring them to life?",

      "Delegate what can be handled by someone else and return your focus to the ideas that spark your joy and creativity.",

      "The world needs more revolutionary ideas, not visionaries who are too bogged down with tasks to execute on The Next Big Thing."
    ]
  }
];

const VirtualBenefits = () => {
  return (
    <section className="benefits-section">

      <h2 className="benefits-heading">
        What can a Virtual Assistant do for your organization?
      </h2>

      <div className="benefits-container">

        {benefits.map((item) => (
          <div className="benefit-card" key={item.id}>

            <div className="benefit-icon">
              <img src={item.image} alt={item.title} />
            </div>

            <h3>{item.title}</h3>

            <div className="benefit-description">
              {item.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default VirtualBenefits;
