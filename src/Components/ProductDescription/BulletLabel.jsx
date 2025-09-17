import '../../assets/css/BulletLabel.css';

const BulletLabel = ({ product, onNext, onPrev }) => {

  const truncateText = (text = '', maxLength = 20) => {
  return text?.length > maxLength ? text.substring(0, maxLength) + '...' : text;
};

  return (
    <div className="bullet-label-container d-flex align-items-center justify-content-center">
      <div className="polygon-left d-flex align-items-center justify-content-center ">
        <div className="center-label text-white d-flex align-items-center justify-content-center ">
          <button
            type="button"
            className="arrow-box left"
            aria-label="Previous"
            onClick={onPrev}
          >
            <i className="bi bi-arrow-left arrow-icon" />
          </button>

          <div className="label-text d-flex align-items-center justify-content-center text-center mx-5">
            <span
  className="fw-bold me-1 text-truncate-tooltip"
  title={product?.productName}
>
  {truncateText(product?.productName, 15)}
</span>

<span
  className="fw-normal text-truncate-tooltip ps-2"
  title={`${product?.description || ''} ${product?.modelCode || 'NA'}`}
>
  {truncateText(`${product?.description || ''} ${product?.modelCode || 'NA'}`, 20)}
</span>

          </div>

          <button
            type="button"
            className="arrow-box right"
            aria-label="Next"
            onClick={onNext}
          >
            <i className="bi bi-arrow-right arrow-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulletLabel;