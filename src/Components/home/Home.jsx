import bgImage from "../../assets/images/Home.jpeg";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import { Link } from "react-router-dom";
import "../../assets/css/Home.css";

export const Home = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center text-white text-center"
      style={{
        backgroundImage: `
      linear-gradient(to right, #e5edf0ff 0%, #d7d8d6 40%, transparent 60%),
      url(${bgImage})
    `,
        backgroundSize: "contain",
        backgroundPosition: "center right",

        backgroundRepeat: "no-repeat",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="position-absolute top-0 start-0 w-100 h-100">
        <div className="d-flex flex-column h-100" style={{ zIndex: 2 }}>
          <Navbar />

          <div className="col-4 pt-4 ps-0 mt-5">
            <h2 className=" mb-0 mt-5 ammunition-heading">
              <span style={{ display: "block" }}>AMMUNITION</span>
              <span style={{ display: "block" }}>HANDBOOK</span>
            </h2>
          </div>

          <div className="col-3 ps-5 d-flex flex-column align-items-start mt-4">
            <Link className="menu-link" to="/products">
              OUR PRODUCTS
            </Link>
            <Link className="menu-link" to="/aboutUs">
              ABOUT US
            </Link>
            <Link className="menu-link" to="/coreBusiness">
              CORE BUSINESS
            </Link>
          </div>

          <div className="mt-auto">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};
