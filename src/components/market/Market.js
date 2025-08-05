import React from "react";
import "./Market.css";

function Market({ goNext, goPrev, isFirst, isLast }) {
  return (
    <div class="market">
      <div className="section">
        <h2>
          <i class="fas fa-bullseye"></i> Market
        </h2>
        <p>Great, we have Found the Information</p>

        <input
          type="text"
          placeholder="Industry Name"
          value="Food & Delivery"
        />
        <input
          type="text"
          placeholder="Sub Industry Name"
          value="Food Delivery"
        />

        <div class="question">
          What is the size of the Industry or Sub Industry
          <br />
          you are targeting?
        </div>

        <div class="option-list">
          <button class="option active">US $ 100 Million - 250 Million</button>
          <button class="option">US $ 250 Million – 500 Million</button>
          <button class="option">US $ 500 Million – 750 Million</button>
          <button class="option">US $ 750 Million – 1 Billion</button>
          <button class="option">US $ 1 Billion + USD</button>
        </div>

        <div className="button">
          <button onClick={goPrev} disabled={isFirst} className="pre-btn">Privious</button>
          <button onClick={goNext} disabled={isLast} className="next-btn">Next</button>
        </div>
      </div>
    </div>
  );
}

export default Market;
