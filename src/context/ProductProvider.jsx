import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate, useParams, useLocation, matchPath } from "react-router-dom";
import { getProducts, getProductById } from "../service/productService";


const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
   const {  productId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("SMALL CALIBER"); 


  const [selectedProductId, setSelectedProductId] = useState(productId || null);
  const [allProducts, setAllProducts] = useState([]);
  const [simplifiedProducts, setSimplifiedProducts] = useState([]);
  const [product, setProduct] = useState(null);
  const [groupedSpecs, setGroupedSpecs] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
const [caliberName, setCaliberName] = useState(null);

  
  const getCaliberOrder = (caliberStr = "") => {
  if (caliberStr === "SMALL CALIBER AMMUNITION") return 0;
  if (caliberStr === "MEDIUM CALIBER AMMUNITION") return 1;
  if (caliberStr === "LARGE CALIBER AMMUNITION") return 2;
  if (caliberStr === "SHOULDER FIRED SYSTEMS CALIBER AMMUNITION") return 3;
  if (caliberStr === "OTHER PRODUCTS AND SERVICES CALIBER AMMUNITION") return 4;
  return Number.MAX_SAFE_INTEGER;
};




  useEffect(() => {
    if (productId) {
      setSelectedProductId(productId);
    } else {
      setSelectedProductId(null);
    }
  }, [productId]);

  useEffect(() => {
    getProducts()
      .then((res) => {
        const fullList = res.data?.data || [];
        setAllProducts(fullList);

        const simplifiedList = fullList
          .map((p) => ({ id: p.id, caliber: p.caliber || "", name: (p.caliber || "").trim() }))
          .sort((a, b) => getCaliberOrder(a.caliber) - getCaliberOrder(b.caliber));

        setSimplifiedProducts(simplifiedList);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setAllProducts([]);
        setSimplifiedProducts([]);
      });
  }, []);

  useEffect(() => {
    if (!selectedProductId) {
      setProduct(null);
      return;
    }

    setLoading(true);
    setError(null);

    getProductById(selectedProductId)
      .then((res) => {
        const prodData = res.data?.data || {};
        let parsedExtraDetails = {};
        try {
          parsedExtraDetails = JSON.parse(prodData.extraDetails || "{}");
        } catch (err) {
          console.error("Invalid JSON in extraDetails:", err);
        }

        const fullProduct = {
          ...res.data,
          data: { ...prodData, extraDetailsParsed: parsedExtraDetails },
        };

        setProduct(fullProduct);

        if (Array.isArray(prodData.specifications)) {
          const grouped = prodData.specifications.reduce((acc, spec) => {
            if (!acc[spec.label]) acc[spec.label] = [];
            acc[spec.label].push(spec.value);
            return acc;
          }, {});
          setGroupedSpecs(grouped);
        } else {
          setGroupedSpecs({});
        }
      })
      .catch((err) => {
        console.error("Failed to fetch product:", err);
        setError(err?.message || "Failed to fetch product");
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [selectedProductId]);

  
  const handleProductClick = (productId) => {
  setSelectedProductId(productId);
  navigate(`/products/${productId}`);
};



  const handleBackToList = () => {
    setSelectedProductId(null);

    const isDetailPage = matchPath("/products/:productId", location.pathname);
    const isListPage = matchPath("/products", location.pathname);

    if (isDetailPage) {
      navigate(`/products`, { replace: true });
    } else if (isListPage) {
      navigate("/home", { replace: true });
    } else {
      navigate("/home", { replace: true });
    }
  };

useEffect(() => {
  if (product?.data?.caliber) {
    setCaliberName(product.data.caliber);
  } else {
    setCaliberName(null); 
  }
}, [product]);

  return (
    <ProductContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedProductId,
        setSelectedProductId,
        product,
        groupedSpecs,
        allProducts,
        simplifiedProducts,
        loading,
        error,
         handleProductClick,
        handleBackToList,
        caliberName,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

 export const useProductContext = () => useContext(ProductContext);




