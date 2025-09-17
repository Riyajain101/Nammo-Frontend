import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProductContext } from '../../context/ProductProvider';

export const useProductNavigation = () => {
  const navigate = useNavigate();
  const { selectedProductId, setSelectedProductId, simplifiedProducts } = useProductContext();
  const [currentProductId, setCurrentProductId] = useState(selectedProductId);

  useEffect(() => {
    setCurrentProductId(selectedProductId);
  }, [selectedProductId]);

  const handleNavigate = (direction) => {
    const index = simplifiedProducts.findIndex((p) => String(p.id) === String(currentProductId));
    if (index === -1) return;

    const nextIndex = direction === "next"
      ? (index + 1) % simplifiedProducts.length
      : (index - 1 + simplifiedProducts.length) % simplifiedProducts.length;

    const nextId = simplifiedProducts[nextIndex].id;
    setCurrentProductId(nextId);
    setSelectedProductId(nextId);
    navigate(`/products/${nextId}`, { replace: true });
  };

  return { currentProductId, handleNavigate };
};
