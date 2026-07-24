"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { useUI } from "@/lib/store";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { value: "all", label: "Toutes les catégories" },
  { value: "sacs-a-main", label: "Sacs à main" },
  { value: "sacs-bandouliere", label: "Sacs bandoulière" },
  { value: "sacs-de-soiree", label: "Sacs de soirée" },
  { value: "sacs-de-voyage", label: "Sacs de voyage" },
  { value: "portefeuilles", label: "Portefeuilles" },
  { value: "nouveautes", label: "Nouveautés" },
  { value: "promotions", label: "Promotions" },
];

const COLORS = [
  "Noir",
  "Beige",
  "Blanc",
  "Rouge",
  "Brun",
  "Nude",
  "Bordeaux",
  "Or",
];

const PRICE_MAX = 25000;

export function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [color, setColor] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, PRICE_MAX]);
  const [showFilters, setShowFilters] = useState(false);
  const setViewProduct = useUI((s) => s.setViewProduct);

  // Load products with filters
  const fetchProducts = async (cat = category) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (cat !== "all") params.set("category", cat);
      // Price & color filter client-side for simplicity with badge logic
      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Listen for category filter events from CategoriesSection
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as string;
      // Map category slug to filter. "nouveautes" -> badge=new, "promotions" -> badge=promotion
      if (detail === "nouveautes") {
        setCategory("all");
        fetchProducts("all");
        // then filter client-side by badge
        setBadgeFilter("new");
      } else if (detail === "promotions") {
        setCategory("all");
        fetchProducts("all");
        setBadgeFilter("promotion");
      } else {
        setBadgeFilter(null);
        setCategory(detail);
        fetchProducts(detail);
      }
    };
    window.addEventListener("vipchic:filter-category", handler);
    return () => window.removeEventListener("vipchic:filter-category", handler);
  }, []);

  const [badgeFilter, setBadgeFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (badgeFilter && p.badge !== badgeFilter) return false;
      if (color !== "all" && !p.colors.some((c) => c.name === color)) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      return true;
    });
  }, [products, badgeFilter, color, priceRange]);

  const resetFilters = () => {
    setCategory("all");
    setColor("all");
    setPriceRange([0, PRICE_MAX]);
    setBadgeFilter(null);
    fetchProducts("all");
  };

  return (
    <section id="collection" className="bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <span className="gold-divider mb-4 text-xs tracking-[0.3em] uppercase">
            Notre boutique
          </span>
          <h2 className="font-serif text-4xl font-bold sm:text-5xl">
            La <span className="text-gold-gradient">collection</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Chaque sac est une pièce d'exception, sélectionnée pour son
            raffinement et sa qualité.
          </p>
        </div>

        {/* Toolbar */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Select value={category} onValueChange={(v) => { setCategory(v); setBadgeFilter(null); fetchProducts(v); }}>
              <SelectTrigger className="w-[200px] rounded-full bg-background">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={color} onValueChange={setColor}>
              <SelectTrigger className="w-[160px] rounded-full bg-background">
                <SelectValue placeholder="Couleur" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les couleurs</SelectItem>
                {COLORS.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters((s) => !s)}
              className="gap-2 rounded-full"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Prix
            </Button>

            {(category !== "all" || color !== "all" || badgeFilter) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="gap-1.5 rounded-full text-muted-foreground"
              >
                <X className="h-3.5 w-3.5" /> Réinitialiser
              </Button>
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            {loading ? "Chargement..." : `${filtered.length} produit(s)`}
          </p>
        </div>

        {/* Price slider */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Fourchette de prix</span>
              <span className="text-sm text-muted-foreground">
                {priceRange[0].toLocaleString("fr-DZ")} —{" "}
                {priceRange[1].toLocaleString("fr-DZ")} DZD
              </span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={(v) => setPriceRange(v as [number, number])}
              min={0}
              max={PRICE_MAX}
              step={500}
              className="mt-4"
            />
          </motion.div>
        )}

        {/* Active badge filter indicator */}
        {badgeFilter && (
          <div className="mb-6 flex items-center gap-2">
            <Badge className="bg-gold-gradient text-black">
              {badgeFilter === "new" ? "✨ Nouveautés" : badgeFilter === "promotion" ? "🔥 Promotions" : badgeFilter}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setBadgeFilter(null)}
              className="h-6 gap-1 px-2 text-xs"
            >
              <X className="h-3 w-3" /> Retirer
            </Button>
          </div>
        )}

        {/* Products grid */}
        {loading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl text-muted-foreground">
              Aucun produit ne correspond à votre recherche.
            </p>
            <Button onClick={resetFilters} className="mt-4 rounded-full">
              Voir tous les produits
            </Button>
          </div>
        ) : (
          <div
            className={cn(
              "grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4"
            )}
          >
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onView={(prod) => setViewProduct(prod)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
