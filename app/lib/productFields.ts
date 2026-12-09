// Product data is imported from spreadsheets, so flags and optional text
// fields can arrive as strings such as "FALSE", "TRUE", "0", "N/A" or "".
// These helpers turn those into real booleans / missing values.

import type { Product } from "@/app/types/category";

const FALSE_LIKE = new Set(["", "false", "no", "n", "0", "null", "undefined", "none", "n/a", "na", "-"]);

/** True only for real "yes" values: true, "TRUE", "yes", "1", etc. */
export function isYes(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  if (typeof value === "string") return !FALSE_LIKE.has(value.trim().toLowerCase());
  return false;
}

/** The trimmed text, or undefined when the value is empty or "FALSE"-like. */
export function textValue(value: unknown): string | undefined {
  if (typeof value === "number") return String(value);
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return FALSE_LIKE.has(text.toLowerCase()) ? undefined : text;
}

const normalizeKey = (key: string) => key.toLowerCase().replace(/[^a-z]/g, "");

const OEM_PART_KEYS = ["oempartnumber", "oempartno", "oempn", "manufacturerpartnumber", "mfrpartnumber", "mpn"];
const PACK_SIZE_KEYS = ["packsize", "pack", "packaging", "packagesize", "package", "unitsize", "containersize"];
const SHELF_LIFE_KEYS = ["shelflife"];
// Keys covered by the standard rows, so they are not repeated below them.
const STANDARD_KEYS = new Set([
  ...OEM_PART_KEYS, ...PACK_SIZE_KEYS, ...SHELF_LIFE_KEYS,
  "oem", "manufacturer", "brand", "oemmanufacturer", "traceability",
]);

function findSpec(specs: Record<string, unknown>, keys: string[]): string | undefined {
  for (const [key, value] of Object.entries(specs)) {
    if (keys.includes(normalizeKey(key))) {
      const text = textValue(value);
      if (text) return text;
    }
  }
  return undefined;
}

export const TRACEABILITY_TEXT =
  "Supplied with manufacturer's Certificate of Conformity and batch/lot number";

export interface SpecRow {
  label: string;
  value: string;
}

/**
 * Rows for the product page's specification block: the standard fields first
 * (only those with data), then any other specifications the product has.
 */
export function buildSpecRows(product: Product): SpecRow[] {
  const specs = (product.specifications ?? {}) as Record<string, unknown>;
  const standard: [string, string | undefined][] = [
    ["OEM / Manufacturer", textValue(product.brand)],
    ["OEM Part Number", findSpec(specs, OEM_PART_KEYS) ?? textValue(product.partNumber)],
    ["Pack Size", findSpec(specs, PACK_SIZE_KEYS)],
    ["Traceability", TRACEABILITY_TEXT],
    ["Shelf Life", textValue(product.storage?.shelfLife) ?? findSpec(specs, SHELF_LIFE_KEYS)],
  ];

  const rows: SpecRow[] = standard
    .filter((row): row is [string, string] => Boolean(row[1]))
    .map(([label, value]) => ({ label, value }));

  for (const [key, value] of Object.entries(specs)) {
    if (STANDARD_KEYS.has(normalizeKey(key))) continue;
    const text = textValue(value);
    if (text) rows.push({ label: key, value: text });
  }
  return rows;
}
