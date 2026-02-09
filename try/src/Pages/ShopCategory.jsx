import React, { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../Components/Assets/dropdown_icon.png";
import "./CSS/ShopCategory.css";
import Item from "../Components/Item/Item";
import Offers from "../Components/Offers/Offers";
// import { useNavigate } from "react-router-dom";

const ShopCategory = (props) => {
  const { all_Product } = useContext(ShopContext);
  const [visibleItems, setVisibleItems] = useState(12);
  const [sortOption, setSortOption] = useState("default");
  const [showSortOptions, setShowSortOptions] = useState(false);
// const navigate = useNavigate();
  // Filter products by category
  const categoryProducts = all_Product.filter(
    (item) => props.category === item.category
  );
  const handleShopNowClick = () => {
 
    // navigate(`/${props.category.toLowerCase()}`);
    document.querySelector(".shopcategory-indexSort").scrollIntoView();
 
  };
  // Sort products based on selected option
  const sortedProducts = [...categoryProducts].sort((a, b) => {
    switch (sortOption) {
      case "price-low-high":
        return a.new_price - b.new_price;
      case "price-high-low":
        return b.new_price - a.new_price;
      case "name-a-z":
        return a.name.localeCompare(b.name);
      case "name-z-a":
        return b.name.localeCompare(a.name);
      default:
        return 0; // Default sorting (original order)
    }
  });

  // Slice to only show visible items
  const visibleProducts = sortedProducts.slice(0, visibleItems);

  const handleLoadMore = () => {
    // Increase visible items by 12 or show all if remaining items are less than 12
    setVisibleItems((prev) => Math.min(prev + 12, categoryProducts.length));
  };

  const handleSortOptionClick = (option) => {
    setSortOption(option);
    setShowSortOptions(false);
  };

  return (
    <div className="shop-category">
      {/* <img className="bannerImg" src={props.banner} alt={props.category} /> */}
      <div className="offers">
        <div className="offers-left">
          <h1>FLAT 50% OFF</h1>
          {/* <h1>Tech Deals</h1> */}
          <p>
            <span>12</span> HOURS <span>20</span> MINS
          </p>
          <button onClick={handleShopNowClick}>Shop Now</button>
        </div>
        <div className="offers-right">
          <img src={props.banner} alt="Exclusive Tech Offer" />
          {/* <img
          src={transparent-laptop-pink-laptop-transparent-cover-modern-design-pink-laptop-with-transparent-cover-modern-design6614a1d82c7398.33647511.webp}
          alt="Premium tech bundle"
        /> */}
        </div>
      </div>
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-{visibleProducts.length}</span> out of{" "}
          {categoryProducts.length} products
        </p>

        <div
          className="shopcategory-sort"
          onClick={() => setShowSortOptions(!showSortOptions)}
        >
          Sort by <img src={dropdown_icon} alt="dropdown" />
          {showSortOptions && (
            <div className="sort-options">
              <div onClick={() => handleSortOptionClick("default")}>
                Default
              </div>
              <div onClick={() => handleSortOptionClick("price-low-high")}>
                Price: Low to High
              </div>
              <div onClick={() => handleSortOptionClick("price-high-low")}>
                Price: High to Low
              </div>
              <div onClick={() => handleSortOptionClick("name-a-z")}>
                Name: A to Z
              </div>
              <div onClick={() => handleSortOptionClick("name-z-a")}>
                Name: Z to A
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="shopcategory-products">
        {visibleProducts.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>

      {visibleItems < categoryProducts.length && (
        <button className="shopcategory-loadmore" onClick={handleLoadMore}>
          Explore More
        </button>
      )}
    </div>
  );
};

export default ShopCategory;
