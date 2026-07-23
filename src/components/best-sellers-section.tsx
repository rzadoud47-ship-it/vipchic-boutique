"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Loader2 } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { useUI } from "@/lib/store";
import type { Product } from "@/lib/types";

export function BestSellersSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const setViewProduct = useUI((s) => s.setViewProduct);

  useEffect(() => {
    fetch("/api/products?bestSeller=true")
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      id="best-sellers"
      className="relative overflow-hidden bg-luxe-dark py-20 sm:py-28"
    >
      {/* Decorative gold glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/15 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-gold uppercase backdrop-blur">
            <Flame className="h-3.5 w-3.5" /> Les plus vendus
          </span>
          <h2 className="font-serif text-4xl font-bold text-white sm:text-5xl">
            Nos <span className="text-gold-gradient">Best Sellers</span>
          </h2>
          <p className="mt-4 text-white/70">
            Les sacs préférés de nos clientes. Des pièces plébiscitées pour leur
            élégance et leur qualité incomparable.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <ProductCard
                  product={p}
                  onView={(prod) => setViewProduct(prod)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
