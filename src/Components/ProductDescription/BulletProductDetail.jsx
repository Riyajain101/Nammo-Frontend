import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import BulletSpecsBox from "./BulletSpecsBox";
import BulletProductBox from "./BulletProductBox";
import "../../assets/css/BulletProductDetail.css";
import LargeCaliberSpecsBox from "./LargeCaliberSpecsBox";
import BulletLabel from "./BulletLabel";
import { useProductContext } from '../../context/ProductProvider';
import { useProductNavigation } from "../../hooks/useProductNavigation";

const BulletProductDetail = () => {
  const navigate = useNavigate();
  const {
    selectedProductId,
    product, groupedSpecs

  } = useProductContext(); 


  const isLargeCaliber = product?.data?.caliber === "LARGE CALIBER AMMUNITION";
  const {  handleNavigate } = useProductNavigation();


  useEffect(() => {
    setCurrentProductId(selectedProductId);
  }, [selectedProductId]);

  return (
    <div className="nammo-background">
      <div className="container-fluid py-3 bullet-detail-content">
        <div className="row custom-product-detail">
          <div className="col-2 left-col">
            <div className="product-card-wrapper">
              <ProductCard product={product?.data} />
            </div>
            <div className="bullet-specs-wrapper mt-4">
              {isLargeCaliber && product?.data?.hasVariant ? (
                <LargeCaliberSpecsBox groupedSpecs={groupedSpecs} />
              ) : (
                <BulletSpecsBox product={product?.data} />
              )}
            </div>
          </div>

          <div className="col-12 col-lg-7 d-flex flex-column">
            <div className="bullet-product-box-wrapper">
              <BulletProductBox product={product?.data} />
            </div>
            <div className="bullet-header-wrapper">
              <BulletLabel
                product={product?.data}
                onNext={() => handleNavigate("next")}
                onPrev={() => handleNavigate("prev")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulletProductDetail;
