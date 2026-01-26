import "../../assets/css/ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card w-100">
      <div className="card-header border-bottom-naamo">
        {product?.caliber || "NA"}
      </div>
      <div className="card-body">
        <div className="card-text">
          <h2>{product?.productName || " "}</h2>
          <p>
            {product?.description}
            <br />
            <strong>{product?.modelCode || "NA"}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
