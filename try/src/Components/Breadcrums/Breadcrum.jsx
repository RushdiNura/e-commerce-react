import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Breadcrum.css";
import arrow_icon from "../Assets/breadcrum_arrow.png";

const Breadcrum = ({ product }) => {
  const [activeItem, setActiveItem] = useState("");

  return (
    <nav className="breadcrum">
      <div className="breadcrum-item">
        <Link to="/" onClick={() => setActiveItem("home")}>
          HOME
          {activeItem === "home" && <hr className="breadcrum-hr" />}
        </Link>
      </div>
      <img src={arrow_icon} alt=">" className="breadcrum-separator" />
      <div className="breadcrum-item">
        <Link 
          to="/" 
          onClick={() => setActiveItem("gadgets")}
          className={activeItem === "gadgets" ? "active" : ""}
        >
          GADGETS
          {activeItem === "gadgets" && <hr className="breadcrum-hr" />}
        </Link>
      </div>
      <img src={arrow_icon} alt=">" className="breadcrum-separator" />
      <div className="breadcrum-item">
        <Link
          to={`/${product.category.toLowerCase()}`}
          onClick={() => setActiveItem(product.category.toLowerCase())}
          className={activeItem === product.category.toLowerCase() ? "active" : ""}
        >
          {product.category}
          {activeItem === product.category.toLowerCase() && <hr className="breadcrum-hr" />}
        </Link>
      </div>
      <img src={arrow_icon} alt=">" className="breadcrum-separator" />
      <div className="breadcrum-item current">
        {product.name}
      </div>
    </nav>
  );
};

export default Breadcrum;