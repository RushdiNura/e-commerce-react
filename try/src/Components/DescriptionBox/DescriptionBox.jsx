import React, { useState } from "react";
import "./DescriptionBox.css";

const DescriptionBox = ({ product }) => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div
          className={`descriptionbox-nav-box ${
            activeTab === "description" ? "active" : ""
          }`}
          onClick={() => setActiveTab("description")}
        >
          Specifications
        </div>
        <div
          className={`descriptionbox-nav-box fade ${
            activeTab === "reviews" ? "active" : ""
          }`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews ({product?.reviews?.length || 122})
        </div>
      </div>

      <div className="descriptionbox-content">
        {activeTab === "description" ? (
          <div className="descriptionbox-description">
            <div className="tech-specs">
              <h3>Product Details</h3>
              <p>
                {product?.description ||
                  `This premium tech gadget combines cutting-edge technology with sleek design 
                  to deliver exceptional performance. Engineered for professionals and enthusiasts 
                  alike, it features the latest hardware innovations for seamless multitasking 
                  and immersive experiences.`}
              </p>

              <h3>Key Features</h3>
              <ul className="features-list">
                <li>
                  {product?.feature1 ||
                    "High-performance processor for lightning-fast speeds"}
                </li>
                <li>
                  {product?.feature2 ||
                    "Advanced cooling system for sustained performance"}
                </li>
                <li>
                  {product?.feature3 ||
                    "Premium build quality with durable materials"}
                </li>
                <li>
                  {product?.feature4 || "Customizable RGB lighting options"}
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="descriptionbox-reviews">
            <h3>Customer Reviews</h3>
            <div className="review-summary">
              <div className="rating">
                <span className="average-rating">4.8</span>
                <span className="stars">★★★★★</span>
                <span className="total-reviews">
                  {product?.reviews?.length || 122} reviews
                </span>
              </div>
              {/* Write Review button has been removed */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DescriptionBox;
