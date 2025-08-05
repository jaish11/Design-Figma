import React, { useState } from "react";
import "./Stepper.css";
import Company from "../company/Company";
import Team from "../team/Team";
import Market from "../market/Market";
import Traction from "../traction/Traction";
import Financials from "../financials/Financial";
import Funding from "../funding/Funding";

const steps = [
  { label: "Company", width: 8.5 },
  { label: "Team", width: 24.5 },
  { label: "Market", width: 41.5 },
  { label: "Traction", width: 58.5 },
  { label: "Financials", width: 74.8 },
  { label: "Funding", width: 92 },
];

const Stepper = () => {
  const [page, setPage] = useState(0);

  const pages = [
    <Company />,
    <Team />,
    <Market />,
    <Traction />,
    <Financials />,
    <Funding />,
  ];

  const goNext = () => {
    if (page < pages.length - 1) setPage(page + 1);
  };

  const goPrev = () => {
    if (page > 0) setPage(page - 1);
  };

  return (
    <div className="tab-container">
      {/* Tabs */}
      <div className="tabs">
        {steps.map((step, index) => (
          <button
            key={index}
            className={`tab-button ${page === index ? "active" : ""}`}
            onClick={() => setPage(index)}
          >
            <span>{index + 1}</span> {step.label}
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="progress-track">
        <div
          className="progress-bar"
          style={{ width: `${steps[page].width}%` }}
        ></div>
      </div>

      {/* Step Content (only rendered once) */}
      <div className="step-content">
        {React.cloneElement(pages[page], {
          goNext,
          goPrev,
          isFirst: page === 0,
          isLast: page === pages.length - 1,
        })}
      </div>
    </div>
  );
};

export default Stepper;
