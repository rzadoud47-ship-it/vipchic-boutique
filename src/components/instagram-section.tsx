"use client";

import { motion } from "framer-motion";
import { Instagram, Heart, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/constants";

const POSTS = [
  { image: "/images/insta-1.jpg", likes: 1240, caption: "L'élégance sur marbre" },
  { image: "/images/insta-2.jpg", likes: 980, caption: "Dans notre boutique" },
  { image: "/images/insta-3.jpg", likes: 1520, caption: "Fleurs & raffinement" },
  { image: "/images/insta-4.jpg", likes: 2100, caption: "Flat lay premium" },
  { image: "/images/product-6.jpg", likes: 1850, caption: "Mini sac Perla" },
  { image: "/images/product-1.jpg", likes: 2400, caption: "Sac Augusta" },
];

export function InstagramSection() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <span className="gold-divider mb-4 text-xs tracking-[0.3em] uppercase">
            Suivez-nous
          </span>
          <h2 className="font-serif text-4xl font-bold sm:text-5xl">
            <span className="text-gold-gradient">@vipchic.dz</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Inspirez-vous de nos dernières créations et coulisses sur Instagram.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {POSTS.map((post, idx) => (
            <motion.a
              key={idx}
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <Instagram className="h-6 w-6 text-white" />
                <div className="flex items-center gap-1 text-xs text-white">
                  <Heart className="h-3 w-3 fill-gold text-gold" />
                  {post.likes}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            asChild
            variant="outline"
            className="btn-shine gap-2 rounded-full border-gold/40 px-7 hover:border-gold hover:text-gold"
          >
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram className="h-4 w-4" />
              Suivez-nous sur Instagram
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
