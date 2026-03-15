import LocalProductCard from "@/components/LocalProductCard";
import ProductModal from "@/components/ProductModal";
import { Button } from "@/components/ui/button";
import { useLocalCart } from "@/context/LocalCartContext";
import type { LocalProduct } from "@/lib/staticData";
import { PRODUCTS } from "@/lib/staticData";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="eyebrow-rule font-body text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-5">
      {children}
    </p>
  );
}

const CATEGORY_TILES = [
  { label: "Women's Dresses", filter: "dresses", gender: "women" as const },
  { label: "Women's Tops", filter: "tops", gender: "women" as const },
  { label: "Men's Hoodies", filter: "hoodies", gender: "men" as const },
  { label: "Men's Streetwear", filter: "streetwear", gender: "men" as const },
  { label: "Matching Sets", filter: "sets", gender: "unisex" as const },
  { label: "Accessories", filter: "accessories", gender: "unisex" as const },
];

const CAT_IMAGES: Record<string, string> = {
  dresses: "/assets/generated/product-floral-midi-dress.dim_800x1000.jpg",
  tops: "/assets/generated/product-ribbed-crop-top.dim_800x1000.jpg",
  hoodies: "/assets/generated/product-oversized-hoodie.dim_800x1000.jpg",
  streetwear:
    "/assets/generated/product-mens-streetwear-hoodie.dim_800x1000.jpg",
  sets: "/assets/generated/product-matching-streetwear-set.dim_800x1000.jpg",
  accessories: "/assets/generated/product-fashion-sunglasses.dim_800x1000.jpg",
};

export default function HomePage() {
  const { addItem } = useLocalCart();
  const [detailProduct, setDetailProduct] = useState<LocalProduct | null>(null);

  const newArrivals = PRODUCTS.filter((p) => p.isNew);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  function handleAddToCart(product: LocalProduct, qty: number) {
    for (let i = 0; i < qty; i++) addItem(product);
  }

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/assets/generated/hero-banner.dim_1600x900.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-black/60" />
        <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="eyebrow-rule font-body text-[10px] tracking-[0.4em] uppercase text-white/60 mb-7"
          >
            New Collection 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-[-0.02em] mb-7"
          >
            Modern Style
            <br />
            <em className="italic font-light">for Men &amp; Women</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="font-body text-sm text-white/60 mb-12 tracking-[0.06em] font-light"
          >
            Crafted for those who define their own elegance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="flex items-center justify-center gap-6"
          >
            <Link to="/shop">
              <Button
                data-ocid="hero.primary_button"
                className="bg-white text-foreground hover:bg-white/90 font-body text-[10px] tracking-[0.3em] uppercase px-12 py-6 rounded-none"
              >
                Explore Collection
              </Button>
            </Link>
            <Link
              to="/about"
              className="font-body text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors border-b border-white/30 pb-0.5"
            >
              Our Story
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="h-8 w-px bg-white/30 animate-pulse" />
          <p className="text-white/30 text-[9px] tracking-[0.3em] uppercase">
            Scroll
          </p>
        </div>
      </section>

      {/* ── Featured Collections ─────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6 lg:px-10 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUp} custom={0}>
            <SectionLabel>Explore Collections</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="section-heading text-5xl md:text-6xl lg:text-7xl"
          >
            Featured Collections
          </motion.h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative group overflow-hidden"
          >
            <div className="img-zoom-container aspect-[4/3] overflow-hidden">
              <img
                src="/assets/generated/collection-women.dim_800x600.jpg"
                alt="Women's Collection"
                className="img-zoom w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-10">
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-white/60 mb-2">
                Women
              </p>
              <h3 className="font-display text-4xl font-light text-white mb-6">
                Women&apos;s Edit
              </h3>
              <Link to="/women">
                <Button
                  variant="outline"
                  className="border-white/70 text-white bg-transparent hover:bg-white hover:text-foreground font-body text-[10px] tracking-[0.25em] uppercase rounded-none px-8 py-4 w-fit"
                >
                  Shop Women
                </Button>
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative group overflow-hidden"
          >
            <div className="img-zoom-container aspect-[4/3] overflow-hidden">
              <img
                src="/assets/generated/collection-men.dim_800x600.jpg"
                alt="Men's Collection"
                className="img-zoom w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-10">
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-white/60 mb-2">
                Men
              </p>
              <h3 className="font-display text-4xl font-light text-white mb-6">
                Men&apos;s Edit
              </h3>
              <Link to="/men">
                <Button
                  variant="outline"
                  className="border-white/70 text-white bg-transparent hover:bg-white hover:text-foreground font-body text-[10px] tracking-[0.25em] uppercase rounded-none px-8 py-4 w-fit"
                >
                  Shop Men
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── New Arrivals ─────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} custom={0}>
              <SectionLabel>Just In</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="section-heading text-5xl md:text-6xl lg:text-7xl"
            >
              New Arrivals
            </motion.h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7">
            {newArrivals.map((product, i) => (
              <motion.div
                key={product.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <LocalProductCard
                  product={product}
                  index={i + 1}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onClick={() => setDetailProduct(product)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Best Sellers ─────────────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6 lg:px-10 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUp} custom={0}>
            <SectionLabel>Community Favorites</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="section-heading text-5xl md:text-6xl lg:text-7xl"
          >
            Best Sellers
          </motion.h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
          {bestSellers.map((product, i) => (
            <motion.div
              key={product.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
            >
              <LocalProductCard
                product={product}
                index={i + 1}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onClick={() => setDetailProduct(product)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Shop by Category ─────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} custom={0}>
              <SectionLabel>Browse</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="section-heading text-5xl md:text-6xl"
            >
              Shop by Category
            </motion.h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {CATEGORY_TILES.map((tile, i) => (
              <motion.div
                key={tile.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={
                    tile.gender === "men"
                      ? "/men"
                      : tile.gender === "women"
                        ? "/women"
                        : "/shop"
                  }
                  className="group block relative aspect-[3/4] overflow-hidden bg-background"
                >
                  <img
                    src={CAT_IMAGES[tile.filter]}
                    alt={tile.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-5">
                    <span className="font-display text-base font-medium text-white">
                      {tile.label}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {detailProduct && (
        <ProductModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}
