import React from "react";
import "../../assets/css/BulletSpecsBox.css"; 

const BulletSpecsBox = ({ product, groupedSpecs }) => {
  const specs = product?.specifications || [];
  const hasGroupedData = groupedSpecs && Object.keys(groupedSpecs).length > 0;

  return (
    <div className="specs-container w-100 h-100">
       <div className="specs-header"> 
         <div className="mb-0"><b>TECHNICAL CHARACTERISTICS</b></div> 
      </div> 
       <div className="specs-grid m-scroll">
        {hasGroupedData
          ? Object.entries(groupedSpecs).map(([key, values], idx) => (
              <React.Fragment key={idx}>
                <div className="spec-label">{key}</div>
                <div className="spec-value">{values.join(", ")}</div>
              </React.Fragment>
            ))
          : specs.length === 0
          ? (


            <div className="no-specs">
              <p>No specifications available</p>
            </div>
          )
          : specs.map((item, index) => (
              <React.Fragment key={index}>
                <div className="spec-label">{item?.label || " "}</div>
                <div className="spec-value">{item?.value || " "}</div>
              </React.Fragment>
            ))
        }
      </div>
      </div>
  );
};

export default BulletSpecsBox;
