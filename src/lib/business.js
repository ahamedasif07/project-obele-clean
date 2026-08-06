import { getBusinessSettings } from "./db/queries";
import { BUSINESS as STATIC_BUSINESS } from "./business-static";

export async function getBusiness() {
  const data = await getBusinessSettings();
  return data ?? STATIC_BUSINESS;
}

export function formatAddressFrom(business) {
  const { street, postalCode, city, country } = business.address;
  return `${street}, ${postalCode} ${city}, ${country}`;
}

export function formatContactFrom(business) {
  if (business.phone) {
    return `${business.email}, ${business.phone}`;
  }
  return business.email;
}

/** @deprecated Use getBusiness() in server components */
export const BUSINESS = STATIC_BUSINESS;

export function formatAddress() {
  return formatAddressFrom(STATIC_BUSINESS);
}

export function formatContact() {
  return formatContactFrom(STATIC_BUSINESS);
}
