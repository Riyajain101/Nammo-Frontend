import { useProductContext } from '../../context/ProductProvider';

const OtherProducts = () => {
  const { selectedProductId ,product} = useProductContext();

  const productData = product?.data;

  if (!productData) return <p>Loading product...</p>;

  return (
    <div className="nammo-background text-primary">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 col-lg-5 left-col d-flex flex-column">
            <div className="ms-5">
              <div>
                <h1 className="nammo-title">{productData?.caliber || ""}</h1>

                {productData?.images?.length > 0 ? (
                  <img
                    src={`data:image/${productData.images[0].type};base64,${productData.images[0].imageData}`}
                    alt={productData.images[0].label || "first-product-img"}
                    style={{
                      borderRadius: "8px",
                      objectFit: "contain",
                      maxWidth: "60%",
                      maxHeight: "180px",
                    }}
                  />
                ) : (
                  <p>No images available</p>
                )}

                {productData?.extraDetailsParsed && (
                  <div className="mt-5 mb-5">
                    <div
                      style={{
                        maxWidth: "600px",
                        maxHeight: "400px",
                        overflow: "auto",
                        padding: "20px",
                      }}
                    >
                      {Object.entries(productData.extraDetailsParsed).map(
                        ([key, value], index) => (
                          <div key={index} className="mb-3">
                            {!key.startsWith("<") && <b>{key}</b>}
                            <div dangerouslySetInnerHTML={{ __html: value }} />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7 d-flex justify-content-center align-items-center flex-wrap">
            {productData?.images?.length > 1 ? (
              productData.images.slice(1).map((img, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flex: "1 1 50%",
                  }}
                >
                  <img
                    src={`data:image/${img.type};base64,${img.imageData}`}
                    alt={img.label || `image-${idx}`}
                    style={{
                      borderRadius: "8px",
                      objectFit: "contain",
                      maxWidth: "90%",
                      maxHeight: "700px",
                    }}
                  />
                </div>
              ))
            ) : (
              <p>No more images available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherProducts;
