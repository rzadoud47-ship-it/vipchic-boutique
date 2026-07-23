"use client";

import { motion } from "framer-motion";
import { ChevronDown, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-luxe-dark"
    >
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Femme élégante avec sac à main de luxe VIP Chic"
          className="h-full w-full object-cover object-center opacity-70 animate-slow-zoom"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        {/* Gold light effect */}
        <div className="pointer-events-none absolute -left-1/4 top-1/3 h-[60vh] w-[60vh] rounded-full bg-gold/20 blur-[120px]" />
        <div className="pointer-events-none absolute right-1/4 top-1/4 h-[40vh] w-[40vh] rounded-full bg-amber-300/10 blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-black/30 px-5 py-2 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          <span className="text-xs font-medium tracking-[0.25em] text-gold uppercase">
            Maroquinerie de Luxe · Algérie
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-6xl font-bold leading-[0.95] text-white sm:text-7xl md:text-8xl lg:text-9xl"
        >
          <span className="shimmer-gold">VIP</span>{" "}
          <span className="font-light italic">Chic</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mx-auto my-7 flex items-center justify-center gap-3"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold" />
          <span className="text-sm tracking-[0.3em] text-gold uppercase">L'élégance à chaque détail</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl"
        >
          Découvrez notre collection de sacs élégants pour sublimer votre style.
          Des pièces d'exception, livrées chez vous partout en Algérie.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            asChild
            className="btn-shine group h-13 rounded-full bg-gold-gradient px-8 py-6 text-sm font-semibold tracking-wide text-black shadow-[0_10px_40px_-10px_rgba(212,175,55,0.6)] hover:shadow-[0_15px_50px_-10px_rgba(212,175,55,0.8)]"
          >
            <a href="#collection" className="flex items-center gap-2">
              Découvrir la collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-13 rounded-full border-gold/40 bg-white/5 px-8 py-6 text-sm font-semibold tracking-wide text-white backdrop-blur-md hover:bg-white/10 hover:border-gold"
          >
            <a href="#categories" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              Nouveautés
            </a>
          </Button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs tracking-wide text-white/60"
        >
          <span className="flex items-center gap-2">
            <span className="text-gold">✔</span> Paiement à la livraison
          </span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" />
          <span className="flex items-center gap-2">
            <span className="text-gold">✔</span> Livraison rapide 58 wilayas
          </span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" />
          <span className="flex items-center gap-2">
            <span className="text-gold">✔</span> Qualité premium garantie
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#categories"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/60"
        aria-label="Défiler vers le bas"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-5 items-start justify-center rounded-full border border-white/30 p-1"
        >
          <ChevronDown className="h-3 w-3 text-gold" />
        </motion.div>
      </motion.a>
    </section>
  );
}
