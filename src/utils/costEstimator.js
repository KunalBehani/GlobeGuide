export const getCountryCostMultiplier = (subregion) => {
  if (!subregion) return 1.0;
  
  const highCost = ["Northern America", "Northern Europe", "Western Europe", "Australia and New Zealand"];
  const medHigh = ["Southern Europe", "Eastern Asia", "Eastern Europe"];
  const med = ["South America", "Central America", "Western Asia", "Caribbean"];
  const low = ["South-Eastern Asia", "Southern Asia", "Eastern Africa", "Western Africa", "Middle Africa", "Northern Africa"];
  
  if (highCost.includes(subregion)) return 2.0;
  if (medHigh.includes(subregion)) return 1.4;
  if (med.includes(subregion)) return 1.1;
  if (low.includes(subregion)) return 0.6;
  
  return 1.0;
};
