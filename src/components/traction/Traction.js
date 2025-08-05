import React from "react";
import "./Traction.css";

function Traction({ goNext, goPrev, isFirst, isLast }) {
  return (
    <div className="traction">
      <div className="section card">
        <section role="region" aria-labelledby="traction-heading">
          <div className="header">
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
              <path d="M4 6h16v2H4zm0 5h10v2H4zm0 5h7v2H4z"></path>
              <circle cx="18" cy="8" r="3"></circle>
            </svg>
            <h2 id="traction-heading">Traction</h2>
          </div>
          <p className="subtitle">Great, we have Found the Information</p>
          <form novalidate>
            <label for="traction">Describe your company traction*</label>
            <input
              type="text"
              id="traction"
              name="traction"
              placeholder="Describe your company traction*"
              required
            />
            <label for="gross-fiscal-year">
              Gross Order Value (Fiscal year)*
            </label>
            <input
              type="text"
              id="gross-fiscal-year"
              name="gross-fiscal-year"
              placeholder="Gross Order Value (Fiscal year)*"
              required
            />
            <label for="gross-detail">Gross Order Value - Detail*</label>
            <input
              type="text"
              id="gross-detail"
              name="gross-detail"
              placeholder="Gross Order Value - Detail*"
              required
            />
            <label for="gross-till-date">Gross Order Value (Till Date)*</label>
            <input
              type="text"
              id="gross-till-date"
              name="gross-till-date"
              placeholder="Gross Order Value (Till Date)*"
              required
            />
            <label for="revenue-fiscal-year">
              Revenue Generated (Fiscal Year)*
            </label>
            <input
              type="text"
              id="revenue-fiscal-year"
              name="revenue-fiscal-year"
              placeholder="Revenue Generated (Fiscal Year)*"
              required
            />
            <label for="revenue-details">Revenue Details*</label>
            <input
              type="text"
              id="revenue-details"
              name="revenue-details"
              placeholder="Revenue Details*"
              required
            />
            <label for="own-traction">Add Own Traction Data</label>
            <input
              type="text"
              id="own-traction"
              name="own-traction"
              placeholder="Add Own Traction Data"
            />
          </form>
        </section>
        <div className="button">
          <button onClick={goPrev} disabled={isFirst} className="pre-btn">
            Privious
          </button>
          <button onClick={goNext} disabled={isLast} className="next-btn">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Traction;
