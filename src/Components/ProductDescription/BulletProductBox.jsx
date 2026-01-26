import { useEffect, useRef, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../assets/css/BulletProductBox.css";

const BulletProductBox = ({ product }) => {
  const [minimized, setMinimized] = useState(false);
  const [processedImage,setProcessedImage]=useState(null)
  const canvasRef =useRef(null)

  const handleMinimize = () => {
    if (!minimized) {
      setMinimized(true);
    }else {
        setMinimized(false);
      }
    
  };
  useEffect(() => {
    if (!product?.images?.[0]?.imageData) return;

    const base64Image = product.images[0].imageData;
    const img = new Image();
    img.src = `data:image/png;base64,${base64Image}`;
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        if (r > 200 && g > 200 && b > 200) {
          data[i + 3] = 0; 
        }
      }

      ctx.putImageData(imageData, 0, 0);

      const newBase64 = canvas.toDataURL("image/png");
      setProcessedImage(newBase64);
    };
  }, [product]);


  return (
    <div className="bullet-box border border-3 border-nammo p-4" >
      {minimized && (
        <div className="restore-icon" onClick={handleMinimize}>
          <i className="bi bi-arrow-left"></i>
        </div>
      )}

      <div className="row">
        <div className="col-9"></div>
        <div className="col-2 ms-auto text-end"></div>
      </div>

      <div
        className="vertical-ruler"
        style={{
          position: "absolute",
          top: 0,
          left: minimized ? "calc(100% - 80px)" : "65%",
          width: "3px",
          height: "100%",
          backgroundColor: "#083b71",
        }}
      ></div>

      {minimized && (
        <>
          <div className="vertical-mission"><b>MISSION</b></div>
          <div className="vertical-status"><b>STATUS</b></div>
        </>
      )}

      <div className="bullet-content">
        <div
          className="bullet-image-container"
          style={{
            flex: minimized ? "0 0 calc(100% - 20px)" : "0 0 70%",
            display: "flex",
            justifyContent: "center",
          }}
        >
         
<canvas ref={canvasRef} style={{ display: "none" }} />

{processedImage ? (
  <img
    src={processedImage}
    alt="Bullet"
    className="bullet-image"
  />
) : (
  product?.images?.[0]?.imageData && (
    <img
      src={`data:image/png;base64,${product.images[0].imageData}`}
      alt="Bullet"
      className="bullet-image"
    />
  )
)}
        </div>

        {!minimized && (
          <div className="right-panel p-0">
            <div className="minimize-header ms-5 ps-5" onClick={handleMinimize}>
              <span>MINIMIZE</span>
              <i className="bi bi-arrow-right"></i>
            </div>

            <div className="header-underline" />

            <img
              src={`data:image/png;base64,${product?.images?.[1]?.imageData}`}
              alt=""
              className="soldier-image"
              style={{maxHeight:"200px"}}
            />



         <div className="status-container">
  <div className=" mb-1 "><b>Status</b></div>
      <div className="mission-scroll custom-scroll">
  <div className="mb-3 fs-12 ">{product?.status || "N/A"}</div>
    </div>

  <div>
  <div className="font-bold" ><b>Mission</b></div>
    <div className="mission-scroll custom-scroll">
      <div className="mb-0 small">{product?.mission || "N/A"}</div>
    </div>
  </div>
</div>

          </div>
        )}
        {product?.leadFree && product?.images?.length > 0 && (
  <img
    src={`data:image/png;base64,${product?.images[2]?.imageData}`}
    alt="Bullet"
    className="leadFree"
   
  />
)}
      </div>
    </div>
  );
};

export default BulletProductBox;




