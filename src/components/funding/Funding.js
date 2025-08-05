import React from "react";
import "./Funding.css";

function Funding({ goNext, goPrev, isFirst, isLast }) {
  return (
    <div className="funding">
      <div className=" section container">
        <h1>Funding</h1>
        <p>Great, we have Found the Information</p>
        <form>
          <label style={{ padding: "40px" }} for="valuation">
            Current Valuation*
          </label>
          <input
            type="text"
            id="valuation"
            placeholder="What is the current valuation of your company?"
            required
          />

          <label for="fundingRounds">Number of Funding Rounds*</label>
          <input
            type="number"
            id="fundingRounds"
            placeholder="No. of funding rounds*"
            required
          />

          <label for="totalRaised">Total Amount Raised Till Date*</label>
          <input
            type="text"
            id="totalRaised"
            placeholder="Total Amount raised till date*"
            required
          />

          <label for="lastRound">Amount Raised in Last Round*</label>
          <input
            type="text"
            id="lastRound"
            placeholder="Amount raised in last round*"
            required
          />

          <label for="preValuation">Pre-Valuation (Last Round)*</label>
          <input
            type="text"
            id="preValuation"
            placeholder="Pre-Valuation (Last Round)*"
            required
          />

          <label for="totalInvestors">Total Number of Investors*</label>
          <input
            type="number"
            id="totalInvestors"
            placeholder="Total number of investors*"
            required
          />
        </form>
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

export default Funding;
