import type { Product } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { formatPrice, getProductImage } from "@/lib/imageMap";
import { useState } from "react";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  ocid?: string;
  onClick?: () => void;
}

export default function ProductCard({
  product,
  ocid,
  onClick,
}: ProductCardProps) {
  const { addToCart, isLoading } = useCart();
  const [adding, setAdding] = useState(false);

  async function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation();
    setAdding(true);
    try {
      await addToCart(product.id, 1n);
      toast.success(`${product.name} added to cart`);
    } catch {
      toast.error("Failed to add to cart");
    } finally {
      setAdding(false);
    }
  }

  return (
    <button
      type="button"
      data-ocid={ocid}
      className="group text-left w-full"
      onClick={onClick}
    >
      {/* Image container with overlay badges + slide-up CTA */}
      <div className="img-zoom-container relative aspect-[3/4] overflow-hidden bg-secondary mb-5">
        <img
          src={getProductImage(product)}
          alt={product.name}
          className="img-zoom w-full h-full object-cover"
          loading="lazy"
        />

        {/* Badge overlay — top left */}
        {(product.isNew || product.isBestSeller) && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <Badge className="text-[9px] font-body font-medium tracking-[0.15em] uppercase bg-foreground text-background border-0 px-2 py-0.5 rounded-none">
                New
              </Badge>
            )}
            {product.isBestSeller && (
              <Badge className="text-[9px] font-body font-medium tracking-[0.15em] uppercase bg-background/90 text-foreground border-0 px-2 py-0.5 rounded-none backdrop-blur-sm">
                Best Seller
              </Badge>
            )}
          </div>
        )}

        {/* Slide-up Add to Cart bar */}
        <div className="card-cta-bar">
          <button
            type="button"
            data-ocid="product.add_to_cart_button"
            onClick={handleAddToCart}
            disabled={adding || isLoading}
            className="w-full bg-foreground text-background font-body text-[10px] tracking-[0.25em] uppercase py-3.5 hover:bg-foreground/90 active:bg-foreground/80 transition-colors disabled:opacity-60"
          >
            {adding ? "Adding…" : "Add to Cart"}
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="space-y-1">
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          {product.category}
        </p>
        <h3 className="font-display text-[15px] font-normal text-foreground leading-snug">
          {product.name}
        </h3>
        <p className="font-body text-sm font-semibold text-foreground pt-0.5">
          {formatPrice(product.price)}
        </p>
      </div>
    </button>
  );
}
