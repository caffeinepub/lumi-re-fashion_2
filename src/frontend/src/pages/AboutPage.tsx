import { motion } from "motion/react";

const VALUES = [
  {
    title: "Craftsmanship",
    description:
      "Every piece is constructed with meticulous attention to detail. From hand-finished seams to carefully chosen fabrics, quality is woven into everything we make.",
  },
  {
    title: "Sustainability",
    description:
      "From our production process to our packaging, we take conscious steps to reduce our environmental footprint at every stage of the journey.",
  },
  {
    title: "Timeless Design",
    description:
      "We design pieces that transcend trends — enduring silhouettes and refined details that elevate every wardrobe, season after season.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <img
          src="/assets/generated/hero-banner.dim_1600x900.jpg"
          alt="Lumière Brand"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
          <div className="text-center text-white">
            <p className="font-body text-xs tracking-[0.4em] uppercase text-white/60 mb-4">
              Our Story
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-light italic">
              Founded in Paris,
              <br />
              worn worldwide.
            </h1>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 text-center">
            Lumière Fashion
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-center mb-12 leading-tight">
            Fashion that moves
            <br />
            <em>with you</em>
          </h2>
          <div className="grid md:grid-cols-2 gap-16 text-sm text-foreground/70 leading-loose">
            <p>
              Lumière was born from a simple belief: that everyone deserves to
              wear clothes that make them feel both powerful and beautiful.
              Founded in Paris with a team of passionate designers and stylists,
              we set out to create a global fashion brand for the modern man and
              woman — built on elegance, craft, and substance.
            </p>
            <p>
              Today, Lumière ships to over 60 countries worldwide, offering
              carefully curated collections spanning women&apos;s dresses, tops,
              and sets to men&apos;s streetwear and hoodies. Each piece is
              designed with intention — to fit perfectly, last long, and tell a
              story that&apos;s uniquely yours.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-secondary py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
              What We Stand For
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <div className="w-12 h-px bg-foreground/30 mx-auto mb-8" />
                <h3 className="font-display text-2xl font-medium mb-4">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-foreground/60 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: "60+", label: "Countries" },
            { num: "150K", label: "Happy Customers" },
            { num: "500+", label: "Pieces Designed" },
            { num: "2020", label: "Founded" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="font-display text-4xl font-medium mb-2">
                {stat.num}
              </p>
              <p className="font-body text-xs tracking-widest uppercase text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
