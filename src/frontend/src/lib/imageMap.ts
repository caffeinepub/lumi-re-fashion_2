import type { Product } from "@/backend";

export const PRODUCT_IMAGES: Record<string, string> = {
  "1": "/assets/generated/product-dress-1.dim_600x800.jpg",
  "2": "/assets/generated/product-top-1.dim_600x800.jpg",
  "3": "/assets/generated/product-hoodie-1.dim_600x800.jpg",
  "4": "/assets/generated/product-streetwear-1.dim_600x800.jpg",
  "5": "/assets/generated/product-casual-1.dim_600x800.jpg",
  "6": "/assets/generated/product-dress-2.dim_600x800.jpg",
  "7": "/assets/generated/product-top-2.dim_600x800.jpg",
};

export const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  dresses: "/assets/generated/product-dress-1.dim_600x800.jpg",
  tops: "/assets/generated/product-top-1.dim_600x800.jpg",
  hoodies: "/assets/generated/product-hoodie-1.dim_600x800.jpg",
  streetwear: "/assets/generated/product-streetwear-1.dim_600x800.jpg",
  casual: "/assets/generated/product-casual-1.dim_600x800.jpg",
};

export function getProductImage(product: Product): string {
  return (
    PRODUCT_IMAGES[product.id.toString()] ??
    CATEGORY_FALLBACK_IMAGES[product.category] ??
    "/assets/generated/product-dress-1.dim_600x800.jpg"
  );
}

export function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
