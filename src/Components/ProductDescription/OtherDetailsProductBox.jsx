import React, { useEffect, useRef, useState } from "react";
import "../../assets/css/BulletProductBox.css";

const OtherDetailsProductBox = ({ product }) => {
  const canvasRef = useRef(null);
  const [processedImgSrc, setProcessedImgSrc] = useState(null);

  useEffect(() => {
    if (!product?.images?.[0]?.imageData) return;

    const base64Data = product.images[0].imageData;
    const image = new Image();
    image.src = `data:image/png;base64,${base64Data}`;
    image.crossOrigin = "Anonymous";

    image.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = image.width;
      canvas.height = image.height;
      ctx.drawImage(image, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        if (r > 240 && g > 240 && b > 240) {
          data[i + 3] = 0;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      setProcessedImgSrc(canvas.toDataURL("image/png"));
    };
  }, [product]);

  return (
    <div className="bullet-box border border-3 border-nammo p-4">
      <div className="row">
        <div className="col-9"></div>
        <div className="col-2 ms-auto text-end"></div>
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <div className="d-flex justify-content-center m-5">
        {processedImgSrc ? (
          <img
            src={processedImgSrc}
            alt="Bullet"
            style={{
              height: "470px",
              maxWidth: "57vh",
              zIndex: 2147483646,
            }}
            className="img-fluid bullet-image"
          />
        ) : (
          product?.images?.[0]?.imageData && (
            <img
              src={`data:image/png;base64,${product?.images[0]?.imageData}`}
              alt="Bullet"
              style={{
                height: "470px",
                maxWidth: "57vh",
                zIndex: 2147483646,
              }}
              className="img-fluid bullet-image"
            />
          )
        )}
      </div>
    </div>
  );
};

export default OtherDetailsProductBox;
