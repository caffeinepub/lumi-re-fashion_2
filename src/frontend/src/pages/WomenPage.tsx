import LocalProductCard from "@/components/LocalProductCard";
import ProductModal from "@/components/ProductModal";
import { useLocalCart } from "@/context/LocalCartContext";
import type { LocalProduct } from "@/lib/staticData";
import { PRODUCTS } from "@/lib/staticData";
import { motion } from "motion/react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6 },
  }),
};

export default function WomenPage() {
  const womenProducts = PRODUCTS.filter(
    (p) => p.gender === "women" || p.gender === "unisex",
  );
  const { addItem } = useLocalCart();
  const [selectedProduct, setSelectedProduct] = useState<LocalProduct | null>(
    null,
  );

  function handleAddToCart(product: LocalProduct, qty: number) {
    for (let i = 0; i < qty; i++) addItem(product);
  }

  return (
    <div className="pt-20">
      <section className="relative h-[40vh] min-h-[320px] overflow-hidden">
        <img
          src="/assets/generated/collection-women.dim_800x600.jpg"
          alt="Women's Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60 flex flex-col items-center justify-center text-white">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-body text-xs tracking-[0.35em] uppercase text-white/60 mb-4"
          >
            Lumière
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-5xl md:text-6xl font-light italic"
          >
            Women&apos;s Collection
          </motion.h1>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
        {womenProducts.length === 0 ? (
          <div data-ocid="women.empty_state" className="text-center py-24">
            <p className="font-display text-2xl text-muted-foreground">
              No products found
            </p>
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {womenProducts.map((product, i) => (
              <motion.div key={product.id} variants={fadeUp} custom={i}>
                <LocalProductCard
                  product={product}
                  ocid={`product.item.${i + 1}`}
                  index={i + 1}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onClick={() => setSelectedProduct(product)}
                />
              </motion.div>
            ))}
          </motion.div>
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
