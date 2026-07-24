"use client";

import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useFavorites, useUI, useCart, type ViewProduct } from "@/lib/store";
import { BADGES, formatPrice } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onView?: (product: ViewProduct) => void;
}

export function ProductCard({ product, onView }: ProductCardProps) {
  const toggleFav = useFavorites((s) => s.toggle);
  const isFav = useFavorites((s) => s.ids.includes(product.id));
  const setOrderProduct = useUI((s) => s.setOrderProduct);
  const addItem = useCart((s) => s.addItem);

  const badge = product.badge ? BADGES[product.badge as keyof typeof BADGES] : null;
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:border-gold/40"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {badge && (
            <span
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm",
                badge.className
              )}
            >
              {badge.label}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-black/90 px-3 py-1 text-[11px] font-bold text-gold backdrop-blur-sm">
              -{discount}%
            </span>
          )}
        </div>

        {/* Favorite */}
        <button
          onClick={() => toggleFav(product.id)}
          aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black shadow-md backdrop-blur transition-all hover:scale-110 hover:bg-white"
        >
          <Heart
            className={cn("h-4 w-4 transition-all", isFav && "fill-red-500 text-red-500")}
          />
        </button>

        {/* Quick view overlay */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-2 bg-gradient-to-t from-black/70 to-transparent p-4 transition-transform duration-500 group-hover:translate-y-0">
          {onView && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onView(product)}
              className="btn-shine gap-1.5 rounded-full bg-white text-xs text-black hover:bg-white"
            >
              <Eye className="h-3.5 w-3.5" /> Aperçu
            </Button>
          )}
          <Button
            size="sm"
            onClick={() =>
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                oldPrice: product.oldPrice,
                image: product.images[0],
                color: product.colors[0]?.name || "",
              })
            }
            className="btn-shine gap-1.5 rounded-full bg-gold-gradient text-xs font-semibold text-black hover:opacity-90"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Ajouter
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1 text-gold">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-3 w-3",
                i < Math.round(product.rating)
                  ? "fill-gold text-gold"
                  : "fill-muted text-muted"
              )}
            />
          ))}
          <span className="ml-1 text-[11px] text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>

        <h3
          className="font-serif text-base font-semibold leading-tight text-foreground cursor-pointer hover:text-gold transition-colors"
          onClick={() => onView?.(product)}
        >
          {product.name}
        </h3>

        {/* Colors */}
        <div className="mt-2 flex items-center gap-1.5">
          {product.colors.slice(0, 4).map((c) => (
            <span
              key={c.name}
              className="flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              <span
                className="h-2 w-2 rounded-full border border-black/10"
                style={{ backgroundColor: c.code }}
              />
              {c.name}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <Button
            onClick={() =>
              setOrderProduct({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
              })
            }
            className="btn-shine mt-3 w-full gap-2 rounded-full bg-black text-xs font-semibold tracking-wide hover:bg-black/90"
          >
            Commander
            <ShoppingBag className="h-3.5 w-3.5 text-gold" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
