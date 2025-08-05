import React from "react";
import "./Card.css";

function Card() {
  return (
    <div class="card">
      <div class="header">
        <div class="avatar">
          <i class="fas fa-user"></i>
        </div>
        <div>
          <h3>John Doe</h3>
          <span class="role">CEO</span>
        </div>
      </div>
      <div class="info">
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
  );
}

export default Card;
