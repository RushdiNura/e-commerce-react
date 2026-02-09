import React from "react";
import "./Footer.css";
import footer_logo from "../Assets/logo_big.png";
import instagram_icon from "../Assets/instagram_icon.png";
import pintester_icon from "../Assets/pintester_icon.png";
import whatsapp_icon from "../Assets/whatsapp_icon.png";
import microchip from "../Assets/microchip.png";


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (section) => {
    // You can implement scroll to section or navigation logic here
    console.log(`Navigating to ${section}`);
  };

  const socialLinks = {
    instagram: "https://instagram.com/yourprofile",
    pinterest: "https://pinterest.com/yourprofile",
    whatsapp: "https://wa.me/yournumber",
  };

  return (
    <div className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src={microchip} alt="Company Logo" />
          <p>TECH GADGETS</p>
        </div>

        <ul className="footer-links">
          {["Company", "Products", "Offices", "About", "Contact"].map(
            (item) => (
              <li key={item} onClick={() => handleLinkClick(item)}>
                {item}
              </li>
            )
          )}
        </ul>

        <div className="footer-social-icon">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="footer-icons-container">
              <img src={instagram_icon} alt="Instagram" />
            </div>
          </a>
          <a
            href={socialLinks.pinterest}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="footer-icons-container">
              <img src={pintester_icon} alt="Pinterest" />
            </div>
          </a>
          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="footer-icons-container">
              <img src={whatsapp_icon} alt="WhatsApp" />
            </div>
          </a>
        </div>
      </div>

      <div className="footer-copyright">
        <hr />
        <p>Copyright © {currentYear} - All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
