import React, { useState, useEffect } from "react";
import "./Company.css";
import domain from "../../assets/ic_domain.png";
import group from "../../assets/Group.png";
import { useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

function Company({ goNext, goPrev, isFirst, isLast }) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    hasCompany: null,
    cinNumber: "",
    companyDetails: null,
  });
  const [loading, setLoading] = useState(false);

  // Handle step navigation
  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  // Handle company selection
  const handleCompanySelect = (hasCompany) => {
    setFormData((prev) => ({ ...prev, hasCompany }));
    if (hasCompany) {
      nextStep();
    } else {
      navigate("/");
    }
  };

  // Handle CIN input change
  const handleCinChange = (e) => {
    setFormData((prev) => ({ ...prev, cinNumber: e.target.value }));
  };

  // Simulate API call when moving to step 3
  useEffect(() => {
    if (currentStep === 3 && formData.cinNumber) {
      setLoading(true);
      setTimeout(() => {
        // Mock company data
        setFormData((prev) => ({
          ...prev,
          companyDetails: {
            gstin: "U93020DL2010PTC1B9141",
            companyName: "ZOMATO MEDIA PRIVATE LIMITED",
            companyType: "Public",
            industry: "Food Industry",
            logo: "Zomatologos.svg",
          },
        }));
        setLoading(false);
        nextStep();
      }, 3000);
    }
  }, [currentStep]);

  return (
    <div className="company">
      {/* Step 1: Company Selection */}
      {currentStep === 1 && (
        <div className="step step1">
          <div className="log">
            <img src={domain} alt="domain" />
            <h2>Company</h2>
          </div>
          <p>Do you have a company?</p>
          <div className="options">
            <button
              className="option-btn"
              onClick={() => handleCompanySelect(true)}
            >
              <img src={domain} alt="Yes Icon" />
              <span>Yes</span>
            </button>
            <button
              className="option-btn"
              onClick={() => handleCompanySelect(false)}
            >
              <img src={group} alt="No Icon" />
              <span>No</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 2: CIN Input */}
      {currentStep === 2 && (
        <div className="step step2">
          <div className="log">
            <img src={domain} alt="domain" />
            <h2>Company</h2>
          </div>
          <p>Yes, I have a Company!</p>
          <div className="input">
            <TextField
              className="input-btn"
              id="outlined-basic"
              label="CIN Number"
              variant="outlined"
              value={formData.cinNumber}
              onChange={handleCinChange}
              required
            />
          </div>
          <div className="button">
            <button className="pre-btn" onClick={prevStep}>
              Previous
            </button>
            <button
              className="next-btn"
              onClick={nextStep}
              disabled={!formData.cinNumber.trim()}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Loading */}
      {currentStep === 3 && (
        <div className="step step3">
          <div className="log">
            <img src={domain} alt="domain" />
            <h2>Company</h2>
          </div>
          <p>Yes, I have a Company!</p>
          <div className="spinnner">
            <div className="loading-text">
              We are looking in our Database...
            </div>
            <Spin
              className="spin"
              indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />}
            />
            <div className="loading-text">Hang on!</div>
          </div>
        </div>
      )}

      {/* Step 4: Company Details */}
      {currentStep === 4 && formData.companyDetails && (
        <div className="step step4">
          <div className="log">
            <img src={domain} alt="domain" />
            <h2>Company</h2>
          </div>
          <p>Great, we have Found the Information</p>

          <div className="company-details">
            <div className="detail-item">
              <span>GSM Notice</span>
              <strong>{formData.companyDetails.gstin}</strong>
            </div>
            <div className="detail-item">
              <span>Company Name</span>
              <strong>{formData.companyDetails.companyName}</strong>
            </div>
            <div className="detail-item">
              <span>Type of Company</span>
              <strong>{formData.companyDetails.companyType}</strong>
            </div>
            <div className="detail-item">
              <span>Industry</span>
              <strong>{formData.companyDetails.industry}</strong>
            </div>
            <div className="detail-item">
              <span>Currency Logo</span>
              <strong>{formData.companyDetails.logo}</strong>
            </div>
          </div>

          <div className="button">
            <button className="pre-btn" onClick={prevStep}>
              Previous
            </button>
            <button onClick={goNext} disabled={isLast} className="next-btn">
              Next Step
            </button>
          </div>
        </div>
      )}
    </div>
    // <div className="company">
    //   <div className="step1">
    //     <div className="log">
    //       <img src={domain} alt="domain" />
    //       <h2>Company</h2>
    //     </div>
    //     <p>Do you have a company?</p>
    //     <div class="options">
    //       <button class="option-btn">
    //         <img src={domain} alt="Yes Icon" />
    //         <span>Yes</span>
    //       </button>
    //       <button class="option-btn" onClick={handleYesClick}>
    //         <img src={group} alt="No Icon" />
    //         <span>No</span>
    //       </button>
    //     </div>
    //   </div>
    //   <div className="step2">
    //     <div className="log">
    //       <img src={domain} alt="domain" />
    //       <h2>Company</h2>
    //     </div>
    //     <p>Yes, I have a Company!</p>
    //     <div className="input">
    //       <TextField
    //         className="input-btn"
    //         id="outlined-basic"
    //         label="CIN Number*"
    //         variant="outlined"
    //         TextField="Required"
    //       />
    //     </div>
    //     <div
    //       className="spinnner"
    //       style={{ display: loading ? "flex" : "none" }}
    //     >
    //       <div class="loading-text">We are looking in our Database...</div>
    //       <Spin
    //         className="spin"
    //         indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />}
    //       />
    //       <div class="loading-text">Hang on!</div>
    //     </div>

    //     <div className="button">
    //       <button className="pre-btn">Privious</button>
    //       <button
    //         className="next-btn"
    //         onClick={handleLoding}
    //         disabled={loading}
    //       >
    //         Next
    //       </button>
    //     </div>
    //   </div>
    //   <div className="step2">
    //     <div className="log">
    //       <img src={domain} alt="domain" />
    //       <h2>Company</h2>
    //     </div>
    //     <p>Great, we have Found the Information</p>

    //     <div className="button">
    //       <button className="pre-btn">Privious</button>
    //       <button className="next-btn">Next</button>
    //     </div>
    //   </div>
    // </div>
  );
}

export default Company;
