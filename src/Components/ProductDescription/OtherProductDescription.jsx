import React, { useEffect } from "react";
import "../../assets/css/OtherProductDescription.css";

const OtherProductDescription=({ product })=> {

  let extraDetailsObj = {};
  if (product?.extraDetails) {
    if (typeof product.extraDetails === "string") {
      try {
        extraDetailsObj = JSON.parse(product.extraDetails);
      } catch (e) {
        console.error("Failed to parse extraDetails JSON:", e);
      }
    } else {
      extraDetailsObj = product.extraDetails;
    }
  }

 return (
  <div className="detail-container w-100 h-100 text-primary p-5">
    <div className="scroll-inner">
    {product?.status && (
        <>
          <b>Status</b>
          <div dangerouslySetInnerHTML={{ __html: product.mission }} />
        </>
      )}
      {product?.mission && (
        <>
          <b>Mission</b>
          <div dangerouslySetInnerHTML={{ __html: product.mission }} />
        </>
      )}

      {Object.entries(extraDetailsObj).map(([key, value]) => (
        <div key={key}>
          <b>{key}</b>
          <div dangerouslySetInnerHTML={{ __html: value }} />
        </div>
      ))}
    </div>
  </div>
);

}

export default OtherProductDescription;
