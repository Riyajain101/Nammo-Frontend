const BulletMissionBox = (product) => {
    return (
        <div className=" row m-0 border border-3 border-nammo" >

            <div className="col-6 h-75 p-2">
                <img
                    src={`data:image/png;base64,${product?.product?.images[1]?.imageData}`}
                    alt="Soldier"
                    className="img-fluid h-100"
                    style={{
                        objectFit: "cover",
                        borderTopLeftRadius: "10px",
                        borderBottomLeftRadius: "10px",
                    }}
                />
            </div>

            <div className=" fs-7 divider-nammo col-6 p-0">
                <div className=" border-bottom-naamo p-2">
                    <p className="fw-bold mb-1">Status</p>
                    <p className="mb-3" style={{fontSize:"12px"}}>
                        {product?.product?.status || " "}
                    </p>
                </div>
                <div className="p-2">
                    <p className="fw-bold mb-1">Mission</p>
                    <p className="mb-0 small">
                        {product?.product?.mission || " "}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BulletMissionBox;
