
import React from "react";
import "./AiHuman.css";

const aiHumanComparisonSteps = [
  {
    id: 1,
    title: "What AI Does Best:",
    subTitle: "Fast, Consistent, Low-risk",
    description:
      "AI is great at handling repeatable tasks, creating content quickly, processing information, and providing useful insights.",
  },
  {
    id: 2,
    title: "What PhiDesk Does Best:",
    subTitle: "Discernment, Trust, & Real Partnership",
    description:
      "Our professionals understand context, anticipate needs, make smart decisions, and care about your work the way you do.",
  },
  {
    id: 3,
    title: "Together:",
    subTitle: "AI-Fluent Strategy",
    description:
      "We use AI to work faster and efficiently—so they can focus on what humans do best: think ahead, solve problems, and support you with real care.",
  },
];

const AiHuman = () => {
  return (
    <section className="ai-human-section">
      <div className="ai-human-container">
        <h2 className="ai-human-heading">
          AI-Fluent Partners. Human-First Outcomes.
        </h2>

        <div className="ai-human-grid">
          {aiHumanComparisonSteps.map((step) => (
            <article className="ai-human-card" key={step.id}>
              <h3 className="ai-human-card-title">
                {step.title}
              </h3>

              <h4 className="ai-human-card-subtitle">
                {step.subTitle}
              </h4>

              <p className="ai-human-card-description">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiHuman;
