/**
 * Foto manual cuando el PDF empareja mal la imagen con el SKU.
 * Valor = ruta relativa en public/ (sin leading slash).
 */
export const PRODUCT_IMAGE_BY_CODE = new Map([
  ['100263421', 'images/products/overrides/reebok-100263421.jpg'],
])

export function applyProductImageOverrides(products) {
  for (const p of products) {
    const img = PRODUCT_IMAGE_BY_CODE.get(String(p.code || '').toUpperCase())
    if (img) p.image = img
  }
}