import React, { useContext, useState, useEffect } from "react";
import "./Navbar.css";
import microchip from "../Assets/microchip.png";
import cart_icon from "../Assets/cart_icon.png";
import { Link, useLocation } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const location = useLocation();
  const [menu, setMenu] = useState("shop");
  const { getTotalCartItems } = useContext(ShopContext);

  // Update menu state based on current route
  useEffect(() => {
    const path = location.pathname.split("/")[1];
    if (path) {
      setMenu(path === "" ? "shop" : path);
    }
  }, [location]);

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={microchip} alt="" />
        <p>TECH GADGETS</p>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link style={{ textDecoration: "none", color: "#2a2a2a" }} to="/">
            Gadgets {menu === "shop" ? <hr /> : <></>}
          </Link>
        </li>
        <li onClick={() => setMenu("laptops")}>
          <Link
            style={{ textDecoration: "none", color: "#2a2a2a" }}
            to="/laptops"
          >
            Laptops {menu === "laptops" ? <hr /> : <></>}
          </Link>
        </li>
        <li onClick={() => setMenu("smartphones")}>
          <Link
            style={{ textDecoration: "none", color: "#2a2a2a" }}
            to="/smartphones"
          >
            Smartphones {menu === "smartphones" ? <hr /> : <></>}
          </Link>
        </li>
        <li onClick={() => setMenu("accessories")}>
          <Link
            style={{ textDecoration: "none", color: "#2a2a2a" }}
            to="/accessories"
          >
            Accessories {menu === "accessories" ? <hr /> : <></>}
          </Link>
        </li>
      </ul>

      <div className="nav-login-cart">
        <div className="say">
          <Link to="/login">
            <button>Login</button>
          </Link>
          <Link to="/cart">
            <img src={cart_icon} alt="" />
          </Link>
        </div>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;
