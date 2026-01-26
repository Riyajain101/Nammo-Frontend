export const 
getCaliberOrder = (caliberStr = "") => {
  if (caliberStr === "SMALL CALIBER AMMUNITION") return 0;
  if (caliberStr === "MEDIUM CALIBER AMMUNITION") return 1;
  if (caliberStr === "LARGE CALIBER AMMUNITION") return 2;
  if (caliberStr === "SHOULDER FIRED SYSTEMS CALIBER AMMUNITION") return 3;
  if (caliberStr === "OTHER PRODUCTS AND SERVICES CALIBER AMMUNITION") return 4;
  return Number.MAX_SAFE_INTEGER;
};
