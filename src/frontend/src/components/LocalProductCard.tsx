import type { LocalProduct } from "@/lib/staticData";
import { formatLocalPrice } from "@/lib/staticData";
import { useState } from "react";
import { toast } from "sonner";

interface LocalProductCardProps {
  product: LocalProduct;
  ocid?: string;
  index?: number;
  onClick?: () => void;
  onAddToCart?: (product: LocalProduct) => void;
}

export default function LocalProductCard({
  product,
  ocid,
  index,
  onClick,
  onAddToCart,
}: LocalProductCardProps) {
  const [adding, setAdding] = useState(false);

  function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation();
    setAdding(true);
    setTimeout(() => {
      onAddToCart?.(product);
      toast.success(`${product.name} added to cart`);
      setAdding(false);
    }, 300);
  }

  return (
    <button
      type="button"
      data-ocid={
        ocid ?? (index !== undefined ? `product.item.${index}` : undefined)
      }
      className="group text-left w-full"
      onClick={onClick}
    >
      {/* Image */}
      <div className="img-zoom-container relative aspect-[3/4] overflow-hidden bg-secondary mb-5">
        <img
          src={product.image}
          alt={product.name}
          className="img-zoom w-full h-full object-cover"
          loading="lazy"
        />

        {/* Badges */}
        {(product.isNew || product.isBestSeller) && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="text-[9px] font-body font-medium tracking-[0.15em] uppercase bg-foreground text-background px-2 py-1">
                New
              </span>
            )}
            {product.isBestSeller && (
              <span className="text-[9px] font-body font-medium tracking-[0.15em] uppercase bg-background/90 text-foreground backdrop-blur-sm px-2 py-1">
                Best Seller
              </span>
            )}
          </div>
        )}

        {/* Slide-up CTA */}
        <div className="card-cta-bar">
          <button
            type="button"
            data-ocid={
              index !== undefined ? `product.add_button.${index}` : undefined
            }
            onClick={handleAddToCart}
            disabled={adding}
            className="w-full bg-foreground text-background font-body text-[10px] tracking-[0.25em] uppercase py-3.5 hover:bg-foreground/90 active:bg-foreground/80 transition-colors disabled:opacity-60"
          >
            {adding ? "Adding…" : "Add to Cart"}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground capitalize">
          {product.category}
        </p>
        <h3 className="font-display text-[15px] font-normal text-foreground leading-snug">
          {product.name}
        </h3>
        <p className="font-body text-sm font-semibold text-foreground pt-0.5">
          {formatLocalPrice(product.price)}
        </p>
      </div>
    </button>
  );
}
