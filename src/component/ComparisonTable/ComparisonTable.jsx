
import React from "react";
import "./ComparisonTable.css";
import logo from "../../assets/phidesk_logo.svg";

const comparisonData = [
  {
    title: "Match",
    featured:
      "Real people hand-pick your match (and we get it right on the first try 93% of the time).",
    others: "Algorithmic or self-serve search",
  },
  {
    title: "Quality",
    featured:
      "We only accept the top 3% of talent who applies.",
    others: "Unverified offshore talent or inexperienced beginners.",
  },
  {
    title: "Support",
    featured:
      "Fully managed service with a dedicated success team backing you up.",
    others: "Rotating freelancers or short-term contractors",
  },
  {
    title: "AI Readiness",
    featured:
      "Tech-savvy professionals fluent in modern AI tools and strategy.",
    others: "Inconsistent tech skills or outdated knowledge.",
  },
  {
    title: "Scalability",
    featured:
      "Fractional support designed to scale as you do.",
    others: "One-size-fits-all approach",
  },
];

const ComparisonTable = () => {
  return (
    <section className="comparison-wrapper">
      <div className="difference-header">
        <h2>
          The <span>Φ</span> Difference
        </h2>
      </div>

      <div className="comparison-table">

        {/* Desktop Headers */}
        <div className="comparison-header empty-header"></div>

        <div className="comparison-header featured-header">
          <img src={logo} alt="phidesk" />
        </div>

        <div className="comparison-header others-header">
          Others
        </div>

        {/* Comparison Rows */}
        {comparisonData.map((item, index) => (
          <div className="comparison-row" key={item.title}>

            <div
              className={`comparison-cell row-title ${
                index % 2 === 0 ? "light-row" : "dark-row"
              }`}
            >
              {item.title}
            </div>

            <div className="comparison-cell featured-cell">
              <span className="mobile-label">
                PHIDESK:
              </span>

              <span className="featured-text">
                {item.featured}
              </span>
            </div>

            <div
              className={`comparison-cell others-cell ${
                index % 2 === 0 ? "light-row" : "dark-row"
              }`}
            >
              <span className="mobile-label">
                Others:
              </span>

              <span className="others-text">
                {item.others}
              </span>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default ComparisonTable;
