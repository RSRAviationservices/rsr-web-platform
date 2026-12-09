// Shared page-title and brand-claim rules for the public site.

export const SITE_NAME = "RSR Aviation Services Pvt Ltd";
export const SITE_SHORT_NAME = "RSR Aviation";
export const SITE_URL = "https://www.rsraviation.com";

export const HOME_TITLE =
  "RSR Aviation Services – Aerospace Consumables Supplier & Official Distributor";
export const HOME_DESCRIPTION =
  "Powering global aerospace excellence with world-class consumables. Trusted by Boeing, Airbus, and defense contractors worldwide.";

/**
 * Brands RSR Aviation is an official distributor for. Only these brands may be
 * described as "Official Distributor" (or similar) anywhere on the site.
 * Matching ignores case, spaces and punctuation, so "Sherwin Williams" and
 * "SHERWIN-WILLIAMS" both match "Sherwin-Williams".
 */
export const OFFICIAL_DISTRIBUTOR_BRANDS = [
  "Sandstrom",
  "Sherwin-Williams",
  "tesa",
  "GRM Systems",
];

const normalizeBrand = (brand: string) =>
  brand.toLowerCase().replace(/[^a-z0-9]/g, "");

const OFFICIAL_DISTRIBUTOR_KEYS = new Set(
  OFFICIAL_DISTRIBUTOR_BRANDS.map(normalizeBrand)
);

export function isOfficialDistributorBrand(brand?: string | null): boolean {
  if (!brand) return false;
  return OFFICIAL_DISTRIBUTOR_KEYS.has(normalizeBrand(brand));
}

/** Title for a brand page; the root layout's template appends nothing here. */
export function brandPageTitle(brand: string): string {
  return isOfficialDistributorBrand(brand)
    ? `${brand} | ${SITE_SHORT_NAME} – Official Distributor`
    : `${brand} | ${SITE_SHORT_NAME}`;
}

export function productMetaDescription(
  productName: string,
  manufacturer?: string | null
): string {
  const oem = manufacturer?.trim() ? ` (OEM: ${manufacturer.trim()})` : "";
  return `Buy genuine ${productName}${oem} with CoC and full traceability. AS9120-certified supplier.`;
}
