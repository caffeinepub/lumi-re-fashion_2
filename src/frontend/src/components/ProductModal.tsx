import { Button } from "@/components/ui/button";
import type { LocalProduct } from "@/lib/staticData";
import { formatLocalPrice } from "@/lib/staticData";
import { useState } from "react";

const SIZES = ["XS", "S", "M", "L", "XL"];

interface ProductModalProps {
  product: LocalProduct;
  onClose: () => void;
  onAddToCart: (p: LocalProduct, qty: number) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        role="presentation"
        className="relative bg-background w-full sm:max-w-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        data-ocid="product.dialog"
      >
        <button
          type="button"
          onClick={onClose}
          data-ocid="product.close_button"
          className="absolute top-4 right-4 z-10 text-foreground/50 hover:text-foreground text-2xl leading-none"
        >
          ×
        </button>
        <div className="aspect-[3/4] overflow-hidden bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-8 space-y-5">
          <div>
            <p className="font-body text-[10px] tracking-widest uppercase text-muted-foreground mb-1 capitalize">
              {product.category}
            </p>
            <h2 className="font-display text-2xl font-medium">
              {product.name}
            </h2>
            <p className="font-body text-xl font-semibold mt-1">
              {formatLocalPrice(product.price)}
            </p>
          </div>
          <p className="font-body text-sm text-foreground/70 leading-relaxed">
            {product.description}
          </p>
          <div>
            <p className="font-body text-xs tracking-widest uppercase mb-3">
              Size
            </p>
            <div className="flex gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`h-10 w-10 text-xs font-medium border transition-colors ${
                    size === s
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-foreground border-border hover:border-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-body text-xs tracking-widest uppercase mb-3">
              Quantity
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="h-10 w-10 border border-border hover:border-foreground transition-colors text-sm"
              >
                −
              </button>
              <span className="w-8 text-center font-body">{qty}</span>
              <button
                type="button"
                onClick={() => setQty(qty + 1)}
                className="h-10 w-10 border border-border hover:border-foreground transition-colors text-sm"
              >
                +
              </button>
            </div>
          </div>
          <Button
            onClick={() => {
              onAddToCart(product, qty);
              onClose();
            }}
            className="w-full rounded-none py-6 font-body text-xs tracking-[0.2em] uppercase bg-foreground text-background hover:bg-foreground/90"
          >
            Add to Cart — {formatLocalPrice(product.price * qty)}
          </Button>
        </div>
      </div>
    </div>
  );
}
