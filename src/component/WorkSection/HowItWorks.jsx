
import React from "react";
import "./HowItWorks.css";

import light from "../../assets/lightbulb-setting.png";
import rocket from "../../assets/rocket-hand.png";
import audit from "../../assets/audit.png";
import business_icon from "../../assets/business-deal.png";
import people from "../../assets/people-network-partner.png";

const steps = [
  {
    id: 1,
    icon: light,
    title: "We understand your needs.",
    description: "Share your tasks, your tools, and your goals.",
  },
  {
    id: 2,
    icon: audit,
    title: "We identify your solution.",
    description:
      "Data, admin, or web work. We match the work to what you need.",
  },
  {
    id: 3,
    icon: business_icon,
    title: "You meet your specialist.",
    description:
      "You’ll know who is working for you. They learn your tools before they start.",
  },
  {
    id: 4,
    icon: rocket,
    title: "We launch onboarding.",
    description:
      "We set up everything in clear steps so nothing gets missed.",
  },
  {
    id: 5,
    icon: people,
    title: "We stay connected.",
    description:
      "We send updates and check in often. If you need changes, just tell us.",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-section">
      <div className="how-container">
        <h2 className="how-heading">Here's How It Works:</h2>

        <div className="how-grid">
          {steps.map((step) => (
            <div className="how-card" key={step.id}>
              <div className="how-icon">
                <img src={step.icon} alt={step.title} />
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
