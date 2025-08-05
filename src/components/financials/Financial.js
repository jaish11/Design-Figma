import React from "react";
import "./Financial.css";

function Financial({ goNext, goPrev, isFirst, isLast }) {
  return (
    <div className="financials">
      <div class="section container">
        <h1>Financials</h1>
        <p style={{display:'flex',justifyContent:'center',textAlign:'center'}}>Great, we have Found the Information</p>
        <form>
          <label style={{padding:'40px',}} for="salesMarketing">Sales and Marketing</label>
          <input
            type="text"
            id="salesMarketing"
            placeholder="Sales And Marketing"
          />
          <label for="technologyCost">Technology Cost</label>
          <input
            type="text"
            id="technologyCost"
            placeholder="Technology Cost"
          />
          <label for="people">People</label>
          <input type="text" id="people" placeholder="People" />
          <label for="ebitda">EBITDA*</label>
          <input type="text" id="ebitda" placeholder="EBITDA*" />
          <label for="tax">Tax*</label>
          <input type="text" id="tax" placeholder="Tax*" />
          <label for="profitLoss">Profit/Loss After Tax*</label>
          <input
            type="text"
            id="profitLoss"
            placeholder="Profit/Loss After Tax*"
          />
        </form>
        <div className="button">
          <button onClick={goPrev} disabled={isFirst} className="pre-btn">Privious</button>
          <button onClick={goNext} disabled={isLast} className="next-btn">Next</button>
        </div>
      </div>
    </div>
  );
}

export default Financial;
