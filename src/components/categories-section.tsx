"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  Briefcase,
  Sparkles,
  Luggage,
  Wallet,
  Star,
  Tag,
  ArrowUpRight,
} from "lucide-react";

const CATEGORIES = [
  {
    name: "Sacs à main",
    slug: "sacs-a-main",
    description: "L'élégance au quotidien",
    icon: ShoppingBag,
    image: "/images/product-1.jpg",
  },
  {
    name: "Sacs bandoulière",
    slug: "sacs-bandouliere",
    description: "Pratiques & raffinés",
    icon: Briefcase,
    image: "/images/product-5.jpg",
  },
  {
    name: "Sacs de soirée",
    slug: "sacs-de-soiree",
    description: "Pour vos instants glamour",
    icon: Sparkles,
    image: "/images/product-3.jpg",
  },
  {
    name: "Sacs de voyage",
    slug: "sacs-de-voyage",
    description: "Luxe & fonctionnalité",
    icon: Luggage,
    image: "/images/product-4.jpg",
  },
  {
    name: "Portefeuilles",
    slug: "portefeuilles",
    description: "Cuir premium",
    icon: Wallet,
    image: "/images/product-7.jpg",
  },
  {
    name: "Nouveautés",
    slug: "nouveautes",
    description: "Dernières arrivées",
    icon: Star,
    image: "/images/product-6.jpg",
  },
  {
    name: "Promotions",
    slug: "promotions",
    description: "Offres exceptionnelles",
    icon: Tag,
    image: "/images/product-8.jpg",
  },
];

export function CategoriesSection() {
  return (
    <section id="categories" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <span className="gold-divider mb-4 text-xs tracking-[0.3em] uppercase">
            Nos univers
          </span>
          <h2 className="font-serif text-4xl font-bold sm:text-5xl">
            Explorez nos <span className="text-gold-gradient">catégories</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Une sélection raffinée pour chaque occasion. Trouvez le sac qui
            sublime votre style.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            const large = idx === 0 || idx === 4;
            return (
              <motion.a
                key={cat.slug}
                href={`#collection`}
                data-category={cat.slug}
                onClick={(e) => {
                  e.preventDefault();
                  const event = new CustomEvent("vipchic:filter-category", {
                    detail: cat.slug,
                  });
                  window.dispatchEvent(event);
                  document
                    .getElementById("collection")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-card ${
                  large ? "col-span-2 row-span-1" : ""
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/90" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient text-black shadow-lg transition-transform duration-500 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-white sm:text-xl">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/70">{cat.description}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gold opacity-0 transition-all duration-500 group-hover:opacity-100">
                    Découvrir <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
