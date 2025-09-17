
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProductContext } from "../../context/ProductProvider";
import "../../assets/css/Tabs.css";

const tabs = [
  "SMALL CALIBER",
  "MEDIUM CALIBER",
  "LARGE CALIBER",
  "SHOULDER FIRED SYSTEMS",
  "OTHER PRODUCTS AND SERVICES",
];


const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

export default function Tabs() {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState(null);

  const { allProducts, activeTab, setActiveTab, handleProductClick } =
    useProductContext();

  const [filteredProducts, setFilteredProducts] = useState([]);
  
  useEffect(() => {
  if (!activeTab) setActiveTab("SMALL CALIBER");
}, [activeTab, setActiveTab]);

  
  useEffect(() => {
    if (allProducts.length === 0) return;
    const filtered = allProducts.filter(
  (p) => p.caliber.includes(activeTab)
);
    setFilteredProducts(filtered);
  }, [activeTab, allProducts]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    
  };

  const getTextParts = (item) => {
    const fullText = `${item.productName || ""} ${item.modelCode || ""}`.trim();
    const MAX_CHARS = 40;

    if (fullText.length > MAX_CHARS) {
      const displayText = `${fullText.slice(0, MAX_CHARS)} ....`;
      return { displayText, fullText, isTruncated: true };
    }

    return { displayText: fullText, fullText, isTruncated: false };
  };

  return (
    <div className="tabs-container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="section-title n-title p-0 m-0">OUR PRODUCTS</h2>
      </div>

      <div className="tabs d-flex justify-content-start flex-wrap">
        {tabs.map((tab) => (
          <div
            key={tab}
            data-tab={tab}
            className={`tab-item ${activeTab === tab ? "active-tab" : ""}`}
            onClick={() => handleTabClick(tab)}
          >
            <span>{tab}</span>
          </div>
        ))}
      </div>

      <div className="product-grid scrollable">
        {filteredProducts.length === 0 ? (
          <p>No products found for {activeTab}.</p>
        ) : (
          chunkArray(filteredProducts, 15).map((column, columnIndex) => (
            <ul key={columnIndex} className="product-column">
              {column.map((item) => {
                const { displayText, fullText, isTruncated } = getTextParts(item);
                return (
                  <li
                    key={item.id}
                    onClick={() => handleProductClick(item.id)}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      position: "relative",
                      cursor: "pointer",
                      listStyle: "none",
                      padding: "4px 8px",
                    }}
                  >
                    <span>{displayText}</span>
                    {isTruncated && hoveredId === item.id && (
                      <div
                        style={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          zIndex: 1000,
                          background: "rgba(0,0,0,0.85)",
                          color: "#fff",
                          padding: "8px 10px",
                          borderRadius: "4px",
                          whiteSpace: "normal",
                          width: "max-content",
                          maxWidth: "320px",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                          marginTop: "6px",
                        }}
                      >
                        {fullText}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          ))
        )}
      </div>
    </div>
  );
}

