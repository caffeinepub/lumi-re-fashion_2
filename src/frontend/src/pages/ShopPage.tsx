import LocalProductCard from "@/components/LocalProductCard";
import ProductModal from "@/components/ProductModal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocalCart } from "@/context/LocalCartContext";
import type { LocalProduct } from "@/lib/staticData";
import { PRODUCTS } from "@/lib/staticData";
import { motion } from "motion/react";
import { useState } from "react";

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "dresses", label: "Dresses" },
  { value: "tops", label: "Tops" },
  { value: "hoodies", label: "Hoodies" },
  { value: "streetwear", label: "Streetwear" },
  { value: "sets", label: "Sets" },
  { value: "accessories", label: "Accessories" },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<LocalProduct | null>(
    null,
  );
  const { addItem } = useLocalCart();

  const displayProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  function handleAddToCart(product: LocalProduct, qty: number) {
    for (let i = 0; i < qty; i++) addItem(product);
  }

  return (
    <div className="pt-20">
      <section className="py-16 px-6 text-center bg-secondary">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Our Collection
        </p>
        <h1 className="font-display text-5xl font-medium">Shop All</h1>
      </section>

      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 overflow-x-auto">
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="bg-transparent gap-1 h-auto">
              {CATEGORIES.map((cat) => (
                <TabsTrigger
                  key={cat.value}
                  value={cat.value}
                  data-ocid="shop.tab"
                  className="font-body text-xs tracking-widest uppercase rounded-none data-[state=active]:bg-foreground data-[state=active]:text-background px-5 py-2"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      <section className="py-16 px-6 max-w-7xl mx-auto">
        {displayProducts.length === 0 ? (
          <div data-ocid="shop.empty_state" className="text-center py-24">
            <p className="font-display text-2xl text-muted-foreground">
              No products found
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {displayProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <LocalProductCard
                  product={product}
                  ocid={`product.item.${i + 1}`}
                  index={i + 1}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onClick={() => setSelectedProduct(product)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}
