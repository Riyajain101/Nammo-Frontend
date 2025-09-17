
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductContext } from '../../context/ProductProvider';

import ProductCard from './ProductCard';
import OtherProductDescription from './OtherProductDescription';
import OtherDetailsProductBox from './OtherDetailsProductBox';
import BulletLabel from './BulletLabel';
import PageLoader from '../../loader/PageLoader';
import { useProductNavigation } from '../../hooks/useProductNavigation';

function OtherProductWithMission() {

  const navigate = useNavigate();
    const { 
    selectedProductId, 
   
    loading,
    product 
  } = useProductContext();

  const { handleNavigate } = useProductNavigation();


  useEffect(() => {
    setCurrentProductId(selectedProductId);
  }, [selectedProductId]);


  if (loading) return <PageLoader />;


  return (
    <div className="nammo-background">
      <div className="container-fluid py-1 bullet-detail-content">
        <div className="row custom-product-detail">
          <div className="col-12 col-lg-5 left-col">
            <div className="product-card-wrapper">
              <ProductCard product={product?.data} />
            </div>
            <div className="bullet-specs-wrapper mt-4">
              <OtherProductDescription product={product?.data} />
            </div>
          </div>

          <div className="col-12 col-lg-7 d-flex flex-column">
            <div className="bullet-product-box-wrapper">
              <OtherDetailsProductBox product={product?.data} />
            </div>
            <div className="bullet-header-wrapper">
              <BulletLabel
                product={product?.data}
                id={product?.id}
                onNext={() => handleNavigate("next")}
                onPrev={() => handleNavigate("prev")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 export default OtherProductWithMission;

