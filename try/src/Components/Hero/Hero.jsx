


import React from "react";
import "./Hero.css";
import arrow_icon from "../Assets/arrow.png";
import nobg from "../Assets/nobg-removebg-preview (2).png";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation

const Hero = () => {
  // const navigate = useNavigate();
   // Initialize the navigate function

  const handleShopNowClick = () => {
    // You can replace '/shop' with your actual shop route
    // navigate("/laptops");
document.querySelector(".new-collections").scrollIntoView();
    // Alternatively, you could:
    // - Scroll to a shop section: document.getElementById('shop').scrollIntoView()
    // - Open a modal
    // - Dispatch an action if using Redux
    // - Or any other functionality you need
  };

  return (
    <div className="hero">
      <div className="hero-left">
        <h2>PREMIUM TECH ESSENTIALS</h2>
        <div>
          <div className="hero-chip-icon">
            <p>Innovative</p>
            <div className="chip-icon">🚀</div>
          </div>
          <p>Next-Gen</p>
          <p>Devices</p>
        </div>
        <div className="hero-latest-btn" onClick={handleShopNowClick}>
          <div>Shop Now</div>
          <img src={arrow_icon} alt="arrow icon" />
        </div>
      </div>
      <div className="hero-right">
        <img src={nobg} alt="Gaming Setup" />
      </div>
    </div>
  );
};

export default Hero;