import React from "react";
import "../../assets/css/Footer.css";
import nammoLogo from "../../assets/images/nammoLogo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">
        < img src={nammoLogo} alt="Nammo Logo" className="logo-image"
          style={{ height: "23px" }}
        />

      </div>
    </footer>
  );
};

export default Footer;
