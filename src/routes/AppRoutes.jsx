
import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

// import BulletProductDetail from "../Components/ProductDescription/BulletProductDetail";
import NammoProducts from "../pages/NammoProducts";
import BulletViewPage from "../Components/viewer/BulletViewPage";
import { Home } from "../Components/home/Home";
import AboutUs from "../Components/home/AboutUs";
import CoreBusiness from "../Components/home/CoreBusiness";
// import CreateProduct from "../Components/create/CreateProduct";
// import OtherProducts from "../Components/ProductDescription/OtherProducts";
// import Variants from "../Components/ProductDescription/Variants";
// import OtherProductWithMission from "../Components/ProductDescription/OtherProductWithMission";
import PageLoader from "../loader/PageLoader";

const AppRoutes = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timeout);
  }, [location.pathname]);

  if (loading) return <PageLoader />;

  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/aboutUs" element={<AboutUs />} />
      <Route path="/coreBusiness" element={<CoreBusiness />} />
      <Route path="/products/:productId?" element={<NammoProducts />} />
      <Route path="/bulletViewer" element={<BulletViewPage />} />
    
      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  );
};

export default AppRoutes;
