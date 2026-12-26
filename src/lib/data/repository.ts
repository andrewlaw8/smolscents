import type {
  BottleOption,
  CatalogProduct,
  Note,
  ReferenceFragrance,
  VaultFormula,
} from "@/types/fragrance";
import { MOCK_BOTTLE_OPTIONS } from "./mock/bottles";
import { MOCK_CATALOG_PRODUCTS } from "./mock/catalog";
import { MOCK_NOTES } from "./mock/notes";
import { MOCK_REFERENCE_FRAGRANCES } from "./mock/references";
import { MOCK_VAULT_FORMULAS } from "./mock/vault";

/**
 * Olfactory Data Repository
 *
 * All UI components and pages fetch domain data exclusively through these
 * async repository functions so the underlying data source can be migrated
 * cleanly from local mocks to Supabase / Postgres without touching UI code.
 *
 * Future Supabase replacement example:
 *   const { data, error } = await supabase.from("notes").select("*").order("tier");
 *   if (error) throw error;
 *   return data;
 */

export async function getNotes(): Promise<Note[]> {
  // TODO(supabase): Replace with `supabase.from("notes").select("*")`
  return Promise.resolve(MOCK_NOTES);
}

export async function getReferenceFragrances(): Promise<ReferenceFragrance[]> {
  // TODO(supabase): Replace with `supabase.from("reference_fragrances").select("*")`
  return Promise.resolve(MOCK_REFERENCE_FRAGRANCES);
}

export async function getBottleOptions(): Promise<BottleOption[]> {
  // TODO(supabase): Replace with `supabase.from("bottle_options").select("*")`
  return Promise.resolve(MOCK_BOTTLE_OPTIONS);
}

export async function getCatalogProducts(): Promise<CatalogProduct[]> {
  // TODO(supabase): Replace with `supabase.from("catalog_products").select("*")`
  return Promise.resolve(MOCK_CATALOG_PRODUCTS);
}

export async function getVaultFormulas(): Promise<VaultFormula[]> {
  // TODO(supabase): Replace with `supabase.from("formulas").select("*")`
  return Promise.resolve(MOCK_VAULT_FORMULAS);
}

export async function getVaultFormulaByCode(
  code: string
): Promise<VaultFormula | null> {
  // TODO(supabase): Replace with:
  //   const { data } = await supabase
  //     .from("formulas")
  //     .select("*")
  //     .ilike("code", code.trim())
  //     .maybeSingle();
  //   return data ?? null;
  const normalized = code.trim().toUpperCase();
  if (!normalized) return null;
  return (
    MOCK_VAULT_FORMULAS.find((f) => f.code.toUpperCase() === normalized) ?? null
  );
}
