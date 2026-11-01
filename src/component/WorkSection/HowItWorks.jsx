import React from "react";
import {
  Lightbulb,
  UserRoundCheck,
  Handshake,
  Settings,
  RefreshCw,
} from "lucide-react";
import "./HowItWorks.css";

const steps = [
  {
    icon: Lightbulb,
    title: "We get to know your world.",
    description: "Not just tasks — your style, your tools, your goals.",
  },
  {
    icon: UserRoundCheck,
    title: "We identify your solution.",
    description:
      "Marketing? Admin? Accounting? All three? We match with purpose, not algorithms.",
  },
  {
    icon: Handshake,
    title: "You meet your team.",
    description:
      "Pre-vetted. U.S.-based. Briefed on your systems. Ready to hit the ground running.",
  },
  {
    icon: Settings,
    title: "We streamline onboarding.",
    description:
      "Proven process at your fingertips to ensure nothing falls through the cracks.",
  },
  {
    icon: RefreshCw,
    title: "We stay close.",
    description: "Ongoing support. Easy adjustments. Regular check-ins.",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-section">
      <div className="how-container">
        <h2 className="how-heading">Here's How It Works:</h2>

        <div className="how-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="how-card" key={index}>
                <div className="how-icon">
                  <Icon size={50} strokeWidth={2.5} />
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
