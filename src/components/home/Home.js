import React from "react";
import "./Home.css";
import Layer_1 from "../../assets/Layer_1.png";
import Layer_2 from "../../assets/Layer_2.png";
import { useNavigate } from "react-router-dom";
import Company from "../company/Company";

function Home() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/step");
  };

  return (
    <main>
      <section className="main-section">
        <h2>Get Started Now</h2>
        <p>
          It’s easy to create a pitch using our online form. Your pitch can be
          in front of investors in a Jiffy
        </p>
        <p className="sub-heading">I'm looking to register as a</p>

        <div className="card-container">
          <div className="card">
            <img src={Layer_2} alt="Entrepreneur" className="icon" />
            <h3>Entrepreneur</h3>
            <p>
              An entrepreneur is someone directly from the startup team, either
              the founders or employees who fill the details.
            </p>
            <button className="btn blue" onClick={handleClick}>
              Continue As Entrepreneur
            </button>
          </div>

          <div className="card">
            <img src={Layer_1} alt="Intermediary" class="icon" />
            <h3>Intermediary</h3>
            <p>
              An Intermediary is a 3rd party who fills the details on behalf of
              the startup and will receive equity if the deal receives funding.
            </p>
            <button className="btn dark" onClick={handleClick}>
              Continue As Intermediary
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
