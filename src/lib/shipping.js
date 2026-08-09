// Domestic (Sweden) shipping cost calculator based on PostNord letter rates.
// The client's rate card (postage for domestic letter, priced in SEK):
//   up to   50g -> 22 kr
//   up to  100g -> 44 kr
//   up to  250g -> 66 kr
//   up to  500g -> 88 kr
//   up to 1000g -> 132 kr
//   up to 2000g -> 154 kr
//
// Per the client: each unit/product is assumed to weigh 80g, so the total
// parcel weight is (total quantity in cart) * UNIT_WEIGHT_G, and the price
// is whichever bracket the total weight falls into.
//
// NOTE: this table only covers up to 2000g (PostNord's "letter" class).
// Orders heavier than that are split into multiple 2000g letter-rate
// parcels as a reasonable extrapolation — confirm with the client whether
// large orders should actually ship as a different (parcel) rate instead.
 
const UNIT_WEIGHT_G = 80;
const MAX_LETTER_WEIGHT_G = 2000;
const MAX_LETTER_PRICE = 154;
 
const RATE_TABLE = [
  { maxWeight: 50, price: 22 },
  { maxWeight: 100, price: 44 },
  { maxWeight: 250, price: 66 },
  { maxWeight: 500, price: 88 },
  { maxWeight: 1000, price: 132 },
  { maxWeight: 2000, price: 154 },
];
 
function priceForWeight(grams) {
  const bracket = RATE_TABLE.find((b) => grams <= b.maxWeight);
  return bracket ? bracket.price : null;
}
 
/**
* @param {number} totalQuantity - total number of units in the cart (sum of all line item quantities)
* @returns {number} shipping cost in SEK (whole kr, matches product.price convention)
*/
export function calculateShippingCost(totalQuantity) {
  const quantity = Math.max(0, Math.floor(Number(totalQuantity) || 0));
  if (quantity === 0) return 0;
 
  const totalWeight = quantity * UNIT_WEIGHT_G;
 
  if (totalWeight <= MAX_LETTER_WEIGHT_G) {
    return priceForWeight(totalWeight);
  }
 
  // Split into full 2000g parcels + one partial parcel for the remainder.
  const fullParcels = Math.floor(totalWeight / MAX_LETTER_WEIGHT_G);
  const remainder = totalWeight % MAX_LETTER_WEIGHT_G;
  const remainderCost = remainder > 0 ? priceForWeight(remainder) : 0;
 
  return fullParcels * MAX_LETTER_PRICE + remainderCost;
}