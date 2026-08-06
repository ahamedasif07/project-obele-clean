import { listFoodLegal, getFoodLegalByProductId } from "./db/queries";
import { FOOD_LEGAL as STATIC_FOOD } from "./food-legal-static";

export async function getFoodLegalList() {
  return listFoodLegal();
}

export async function getFoodLegal(productId) {
  return getFoodLegalByProductId(productId);
}

/** @deprecated Use getFoodLegalList() */
export const FOOD_LEGAL_LIST = Object.values(STATIC_FOOD);

/** @deprecated */
export const FOOD_LEGAL = STATIC_FOOD;
