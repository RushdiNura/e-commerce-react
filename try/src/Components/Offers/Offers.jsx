import React from "react";
import "./Offers.css";
import exclusive_image from "../Assets/cr.png";

const Offers = () => {
    const handleShopNowClick = () => {
    
      document.querySelector(".new-collections").scrollIntoView();
     
    };
  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Tech Deals</h1>
        <p>ONLY ON PREMIUM GADGETS</p>
        <button onClick={handleShopNowClick}>Shop Now</button>
      </div>
      <div className="offers-right">
        {/* <img src={exclusive_image} alt="Exclusive Tech Offer" /> */}
        <img
          src={exclusive_image}
        />
      </div>
    </div>
  );
};

export default Offers;
