// Mirrors the hardcoded divisors in the sheet's own Sell-Through Rate formulas (e.g. Heirs: `=COUNTA(Who)/35`); update by hand when a new drop's total is known.
export const DROP_TOTAL_UNITS: Record<string, number> = {
  Heirs: 35,
  'Born Again': 35,
  'Forever.': 35,
  'Lux Aeterna': 40,
  'Abba X Spero Love Shirt': 70,
};
