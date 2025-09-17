import React from "react";
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import "../../assets/css/CoreBusiness.css";

import imgShoulder from "../../assets/images/ShoulderFired.jpg"; 
import imgAMMUNITION from "../../assets/images/i1.jpg"; 
import imgROCKET from "../../assets/images/i2.jpg"; 
import imgDEMILITARIZATION from "../../assets/images/i3.jpg"; 
import { useNavigate } from "react-router-dom";

const businessItems=[
  {
    title: "AMMUNITION",
    desc: "Nammo is a superior quality producer of small, medium and large caliber ammunition products.",
    img: imgAMMUNITION
  },
  {
    title: "SHOULDER FIRED SYSTEMS",
    desc: "Nammo has a broad range of SFS converting most of the warfighters needs in today's scenarios.",
    img: imgShoulder
  },
  {
    title: "ROCKET MOTORS",
    desc: "Nammo has a unique competance with engineering , analysis and manufacturing of high performance rocket motors and space applications. ",
    img: imgROCKET
  },
  {
    title: "DEMILITARIZATION",
    desc: "Nammo is a world leader within environmentally friendly dmilitarization.",
    img: imgDEMILITARIZATION
  }
]


const CoreBusiness = () => {
     const navigate = useNavigate();
  
  
  const handleBackToList = () => {
      navigate("/home", { replace: true });
  };
  return (
    <div className="d-flex flex-column min-vh-100 overflow-hidden core-business-bg nammo-background">
      <Navbar onBack={handleBackToList}/>

      <div className="core-business-container mt-5">

        <h1 className="core-title">CORE BUSINESS</h1>

        <div className="business-grid">
          {businessItems.map((item, idx) => (
            <div key={idx} className="business-card cb-img">
              {item.img ? (
                <img className="cb-img" src={item.img} alt={item.title} />
              ) : (
                <div className="business-placeholder"></div>
              )}
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CoreBusiness;
