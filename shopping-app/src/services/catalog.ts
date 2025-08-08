export interface CatalogProduct {
  name?: string;
  brand?: string;
  category?: string;
  barcode: string;
}

export async function getProductByBarcode(barcode: string): Promise<CatalogProduct | null> {
  try {
    const url = `https://world.openfoodfacts.org/api/v3/product/${encodeURIComponent(barcode)}.json`;
    const res = await fetch(url);
    if (!res.ok) return { barcode } as CatalogProduct;
    const json = await res.json();
    const p = json?.product || {};
    return {
      barcode,
      name: p.product_name || p.generic_name || undefined,
      brand: p.brands,
      category: (p.categories_tags && p.categories_tags[0]) || undefined,
    } as CatalogProduct;
  } catch (e) {
    return { barcode } as CatalogProduct;
  }
}