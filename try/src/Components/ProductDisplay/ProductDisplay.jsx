import React, { useState, useContext } from "react";
import "./ProductDisplay.css";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSpec, setSelectedSpec] = useState("specs");

  // Default specifications based on category
  const getDefaultSpecs = () => {
    switch (product.category) {
      case "Smartphones":
        return [
          { label: "Processor", value: "Octa-core 3.2GHz" },
          { label: "RAM", value: "8GB" },
          { label: "Storage", value: "128GB/256GB/512GB" },
          { label: "Display", value: '6.7" AMOLED' },
        ];
      case "Laptops":
        return [
          { label: "Processor", value: "Intel Core i7/i9 or Apple M-series" },
          { label: "RAM", value: "16GB" },
          { label: "Storage", value: "512GB SSD" },
          { label: "Display", value: '15.6" 4K' },
        ];
      case "Accessories":
        return [
          { label: "Type", value: "Wireless" },
          { label: "Battery Life", value: "20+ hours" },
          { label: "Connectivity", value: "Bluetooth 5.0" },
          { label: "Features", value: "Noise Cancellation" },
        ];
      default:
        return [
          { label: "Type", value: "Premium Product" },
          { label: "Brand", value: product.name.split(" ")[0] },
          { label: "Model", value: product.name },
          { label: "Year", value: "2023-2024" },
        ];
    }
  };

  // Default features based on category
  const getDefaultFeatures = () => {
    switch (product.category) {
      case "Smartphones":
        return [
          "5G Connectivity",
          "High-resolution camera",
          "Water resistant",
          "Fast charging",
        ];
      case "Laptops":
        return [
          "Thin and lightweight",
          "Backlit keyboard",
          "Multiple USB-C ports",
          "High-resolution display",
        ];
      case "Accessories":
        return [
          "Wireless connectivity",
          "Long battery life",
          "Comfortable design",
          "Premium sound quality",
        ];
      default:
        return [
          "Premium quality",
          "Latest model",
          "Popular choice",
          "Excellent reviews",
        ];
    }
  };

  return (
    <div className="productdisplay">
      {/* Product Images */}
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          {[product.image, product.image, product.image, product.image].map(
            (img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} view ${index + 1}`}
                onClick={() => setSelectedImage(index)}
                className={selectedImage === index ? "selected-thumbnail" : ""}
              />
            )
          )}
        </div>
        <div className="productdisplay-img">
          <img
            className="productdisplay-main-img"
            src={product.image}
            alt={product.name}
          />
        </div>
      </div>

      {/* Product Details */}
      <div className="productdisplay-right">
        <h1>{product.name}</h1>

        {/* Star Ratings */}
        <div className="productdisplay-right-stars">
          {[...Array(4)].map((_, i) => (
            <img key={`star-${i}`} src={star_icon} alt="full star" />
          ))}
          <img src={star_dull_icon} alt="empty star" />
          <p>({product.reviews || 122})</p>
        </div>

        {/* Pricing */}
        <div className="productdisplay-right-prices">
          {product.old_price && (
            <div className="productdisplay-right-price-old">
              ${product.old_price}
            </div>
          )}
          <div className="productdisplay-right-price-new">
            ${product.new_price}
          </div>
        </div>

        {/* Specs/Features Toggle */}
        <div className="productdisplay-right-spec-toggle">
          <button
            className={selectedSpec === "specs" ? "active" : ""}
            onClick={() => setSelectedSpec("specs")}
          >
            Specifications
          </button>
          <button
            className={selectedSpec === "features" ? "active" : ""}
            onClick={() => setSelectedSpec("features")}
          >
            Key Features
          </button>
        </div>

        {/* Specs/Features Content */}
        <div className="productdisplay-right-description">
          {selectedSpec === "specs" ? (
            <ul className="tech-specs">
              {getDefaultSpecs().map((spec, index) => (
                <li key={index}>
                  <strong>{spec.label}:</strong> {spec.value}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="tech-features">
              {getDefaultFeatures().map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Variant Selection - Only show for certain categories */}
        {(product.category === "Smartphones" ||
          product.category === "Laptops") && (
          <div className="productdisplay-right-size">
            <h1>Select Variant</h1>
            <div className="productdisplay-right-sizes">
              {["128GB", "256GB", "512GB", "1TB"].map((variant, index) => (
                <div key={index} className="variant-option">
                  {variant}
                </div>
              ))}
            </div>
          </div>
        )}

        <button onClick={() => addToCart(product.id)} className="add">
          ADD TO CART
        </button>

        <p className="productdisplay-right-category">
          <span>Category:</span> {product.category}
        </p>
        <p className="productdisplay-right-category">
          <span>Tags:</span> Modern, Latest
        </p>
      </div>
    </div>
  );
};

export default ProductDisplay;




