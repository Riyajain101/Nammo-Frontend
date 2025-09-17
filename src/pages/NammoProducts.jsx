
import React from "react";
import { useProductContext } from "../context/ProductProvider";
import Tabs from "../Components/home/Tabs";
import Footer from "../Components/common/Footer";
import Navbar from "../Components/common/Navbar";
import "../assets/css/NammoProducts.css";
import BulletProductDetail from "../Components/ProductDescription/BulletProductDetail";
import OtherProducts from "../Components/ProductDescription/OtherProducts";
import OtherProductWithMission from "../Components/ProductDescription/OtherProductWithMission";
import PageLoader from "../loader/PageLoader";

export default function NammoProducts() {
  const {
    selectedProductId,
    product,
    loading,
    error,
  } = useProductContext();

  const renderProductContent = () => {
    if (!selectedProductId) {
      return <Tabs />; 
    }


    if (error) return <p>Error: {error}</p>;
    if (!product) return <p>Product not found.</p>;

    if (
      !Array.isArray(product.data.specifications) ||
      (product.data.specifications.length === 0 &&
        product.data.caliber !== "SMALL CALIBER AMMUNITION")
    ) {
      return product.data.hasProduct ? (
        <OtherProductWithMission  />
      ) : (
        <OtherProducts  />
      );
    } else {
      return <BulletProductDetail />;
    }
  };

  return (
    <div className="full-container nammo-background h-100">
      <Navbar
        
      />
      <div className="content-area">
        {loading ? <PageLoader /> : renderProductContent()}
      </div>
      <Footer />
    </div>
  );
}
