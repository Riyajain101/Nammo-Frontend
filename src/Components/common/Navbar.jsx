
import React, { useEffect, useState } from "react";
import "../../assets/css/Navbar.css";
import { useLocation, useNavigate } from "react-router-dom";
import nammoLogo from "../../assets/images/NammoLogo.png";
import homeIconWhite from "../../assets/images/Home.png"; 
import { useProductContext } from "../../context/ProductProvider"; 


const customNavcss = {
  "SMALL CALIBER AMMUNITION": { backgroundColor: "#000000", color: "#ffffff" },
  "MEDIUM CALIBER AMMUNITION": { backgroundColor: "#338E2999", color: "#003764" },
  "LARGE CALIBER AMMUNITION": { backgroundColor: "#7399c6", color: "#003764" },
  "SHOULDER FIRED SYSTEMS CALIBER AMMUNITION": { backgroundColor: "#ece67A", color: "#003764" },
  "OTHER PRODUCTS AND SERVICES CALIBER AMMUNITION": { backgroundColor: "#6D9DA4", color: "#003764" },
};
const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/home";

  const { caliberName, handleBackToList } = useProductContext();

  const [caliberStyle, setCaliberStyle] = useState({});

  

  
  useEffect(() => {
    if (caliberName && customNavcss[caliberName]) {
      setCaliberStyle(customNavcss[caliberName]);
    } else {
      setCaliberStyle({});
    }
  }, [caliberName]);

  
   const displayCaliberName = caliberName && caliberName.trim()
     ? caliberName
     : null;
    
  return (
    <div className="custom-navbar d-flex align-items-center justify-content-between">
      <div className="logo-and-back-container d-flex flex-column align-items-start">
        <div className="d-flex">
          <span className="logo-section">
            <img
              src={nammoLogo}
              alt="Nammo Logo"
              className="logo-image"
              style={{ cursor: "pointer", height: "75px" }}
              onClick={() => navigate("/home")}
            />
          </span>

          {displayCaliberName && (
            <span className="caliber-label" style={caliberStyle}>
              {displayCaliberName} AMMUNITION
            </span>
          )}
        </div>

        {!isHome && handleBackToList && (
          <button className="global-back-button" onClick={handleBackToList}>
            <i className="bi bi-arrow-left"></i>
            Back
          </button>
        )}
      </div>

      <div className="menu-section d-flex align-items-center">
        <div className="d-flex justify-content-end align-items-center p-3 nammo-icons">
          <img
            src={homeIconWhite}
            alt="Home"
            onClick={() => navigate("/home")}
            style={{
              cursor: "pointer",
              marginTop: isHome ? "-10px" : "-70px",
              width: "30px",
              height: "30px",
              filter: isHome ? "brightness(0) invert(1)" : "none",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
