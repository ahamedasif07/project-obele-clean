import { listProducts, getProductById } from "./db/queries";
import { PRODUCTS as STATIC_PRODUCTS } from "./products-static";

export async function getProductList(options) {
  return listProducts(options);
}

export async function getProduct(id) {
  return getProductById(id);
}

/** @deprecated Use getProductList() — static fallback for legacy imports */
export const PRODUCT_LIST = Object.values(STATIC_PRODUCTS);

/** @deprecated Use getProduct() */
export const PRODUCTS = STATIC_PRODUCTS;
