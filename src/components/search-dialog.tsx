"use client";

import { useEffect, useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, Loader2, X } from "lucide-react";
import { useUI } from "@/lib/store";
import { BADGES, formatPrice } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SearchDialog() {
  const isOpen = useUI((s) => s.searchOpen);
  const setOpen = useUI((s) => s.setSearchOpen);
  const setViewProduct = useUI((s) => s.setViewProduct);
  const setOrderProduct = useUI((s) => s.setOrderProduct);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.products || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  const onSelect = (p: Product) => {
    setViewProduct(p);
    setOpen(false);
  };

  const popularSearches = ["Sac noir", "Pochette", "Cuir", "Bandoulière", "Premium"];

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl overflow-hidden rounded-3xl border-border p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Recherche</DialogTitle>
          <DialogDescription>Recherchez un sac dans notre collection</DialogDescription>
        </DialogHeader>

        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-border p-4">
          <Search className="h-5 w-5 text-gold" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un sac, une catégorie..."
            className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          ) : query ? (
            <button onClick={() => setQuery("")} aria-label="Effacer">
              <X className="h-5 w-5 text-muted-foreground hover:text-foreground" />
            </button>
          ) : null}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() ? (
            <div className="p-6">
              <p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
                Recherches populaires
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 && !loading ? (
            <div className="p-10 text-center">
              <p className="font-serif text-lg text-muted-foreground">
                Aucun résultat pour « {query} »
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Essayez avec d'autres mots-clés.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((p) => {
                const badge = p.badge
                  ? BADGES[p.badge as keyof typeof BADGES]
                  : null;
                return (
                  <button
                    key={p.id}
                    onClick={() => onSelect(p)}
                    className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-accent"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-14 w-14 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-serif text-sm font-semibold">{p.name}</p>
                        {badge && (
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                              badge.className
                            )}
                          >
                            {p.badge === "promotion" ? "🔥" : p.badge === "new" ? "✨" : "💎"}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {p.colors.map((c) => c.name).join(" · ")}
                      </p>
                    </div>
                    <span className="font-serif text-sm font-bold text-gold">
                      {formatPrice(p.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
