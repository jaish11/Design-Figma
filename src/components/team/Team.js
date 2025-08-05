import React, { useState } from "react";
import "./Team.css"; // Keep your CSS file as is

const Team = ({ goPrev, goNext, isFirst, isLast }) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="section team" style={{ fontFamily: "Rubik" }}>
      <h2>
        <i className="fas fa-users"></i> Company Team
      </h2>
      <p>Great, we have Found the Information</p>

      {!showForm && (
        <>
          <div className="team-section">
            {/* <button className="nav-btn">
              <i className="fas fa-chevron-left"></i>
            </button> */}

            {[1, 2].map((_, i) => (
              <div className="card" key={i}>
                <div className="header">
                  <div className="avatar">
                    <i className="fas fa-user"></i>
                  </div>
                  <div>
                    <h3>John Doe</h3>
                    <span className="role">{i === 0 ? "CEO" : "CFO"}</span>
                  </div>
                </div>
                <div className="info" style={{ fontFamily: "Rubik" }}>
                  <p>
                    <strong>Education:</strong> MBA
                  </p>
                  <p>
                    <strong>Graduation College:</strong> VIT University
                  </p>
                  <p>
                    <strong>Work Experience:</strong> 5 Years
                  </p>
                  <p>
                    <strong>Year of Passing:</strong> 2015-2017
                  </p>
                  <p>
                    <strong>REC:</strong> Lorem ipsum
                  </p>
                  <p>
                    <strong>LinkedIn:</strong> Lorem ipsum
                  </p>
                </div>
              </div>
            ))}

            {/* <button className="nav-btn">
              <i className="fas fa-chevron-right"></i>
            </button> */}
          </div>

          <div className="button-group">
            <button className="secondary-btn" onClick={() => setShowForm(true)}>
              Add new team member
            </button>
            <button className="secondary-btn" onClick={() => setShowForm(true)}>
              Upload Team Members in Bulk
            </button>
          </div>
        </>
      )}

      {/* --- Form Section --- */}
      {showForm && (
        <div className="form-section active-section">
          <h2>
            <i className="fas fa-users"></i> Add Team Member
          </h2>
          <p>Great, we have Found the Information</p>

          <form className="team-form">
            <input type="text" placeholder="Name *" required />
            <div className="row">
              <input type="text" placeholder="Work title *" required />
              <select required className="age-select">
                <option value="">Age *</option>
                <option value="20">20</option>
                <option value="25">25</option>
                <option value="30">30</option>
              </select>
            </div>
            <input type="text" placeholder="Education *" required />
            <input type="text" placeholder="Graduation College" />
            <input type="text" placeholder="REC" />
            <input type="text" placeholder="Year of Passing" />
            <input type="text" placeholder="Work Experience *" required />
            <input type="text" placeholder="Linkedin *" required />

            <button type="submit" className="submit-btn">
              Add Team Member
            </button>
          </form>
        </div>
      )}

      {/* --- Navigation Buttons --- */}
      <div className="button">
        <button onClick={goPrev} disabled={isFirst} className="pre-btn">
          Privious
        </button>
        <button onClick={goNext} disabled={isLast} className="next-btn">
          Next
        </button>
      </div>
    </div>
  );
};

export default Team;
