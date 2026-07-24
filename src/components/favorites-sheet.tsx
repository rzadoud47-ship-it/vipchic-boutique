"use client";

import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Heart, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useFavorites, useUI, useCart } from "@/lib/store";
import { BADGES, formatPrice } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function FavoritesSheet() {
  const isOpen = useFavorites((s) => s.isOpen);
  const setOpen = useFavorites((s) => s.setOpen);
  const ids = useFavorites((s) => s.ids);
  const remove = useFavorites((s) => s.remove);
  const setViewProduct = useUI((s) => s.setViewProduct);
  const setOrderProduct = useUI((s) => s.setOrderProduct);
  const addItem = useCart((s) => s.addItem);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (ids.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        const all: Product[] = d.products || [];
        setProducts(all.filter((p) => ids.includes(p.id)));
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [ids]);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col bg-background sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-serif text-xl">
            <Heart className="h-5 w-5 text-red-500" />
            Mes favoris
            {ids.length > 0 && (
              <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-500">
                {ids.length}
              </span>
            )}
          </SheetTitle>
          <SheetDescription>
            {ids.length === 0
              ? "Vos articles préférés apparaîtront ici."
              : "Retrouvez les sacs que vous avez aimés."}
          </SheetDescription>
        </SheetHeader>

        {ids.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <Heart className="h-9 w-9 text-muted-foreground" />
            </div>
            <div>
              <p className="font-serif text-lg font-semibold">Aucun favori</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Cliquez sur le cœur d'un produit pour l'ajouter ici.
              </p>
            </div>
            <Button
              asChild
              onClick={() => setOpen(false)}
              className="btn-shine gap-2 rounded-full bg-gold-gradient text-black"
            >
              <a href="#collection">Explorer la collection <ArrowRight className="h-4 w-4" /></a>
            </Button>
          </div>
        ) : (
          <div className="mt-4 flex-1 overflow-y-auto pr-1">
            <div className="space-y-3">
              {products.map((p) => {
                const badge = p.badge
                  ? BADGES[p.badge as keyof typeof BADGES]
                  : null;
                return (
                  <div
                    key={p.id}
                    className="flex gap-3 rounded-2xl border border-border bg-card p-3"
                  >
                    <button
                      onClick={() => {
                        setViewProduct(p);
                        setOpen(false);
                      }}
                      className="relative shrink-0"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      {badge && (
                        <span
                          className={cn(
                            "absolute left-1 top-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
                            badge.className
                          )}
                        >
                          {p.badge === "promotion" ? "🔥" : p.badge === "new" ? "✨" : "💎"}
                        </span>
                      )}
                    </button>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          onClick={() => {
                            setViewProduct(p);
                            setOpen(false);
                          }}
                          className="font-serif text-sm font-semibold leading-tight hover:text-gold"
                        >
                          {p.name}
                        </button>
                        <button
                          onClick={() => remove(p.id)}
                          className="text-muted-foreground hover:text-red-500"
                          aria-label="Retirer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="mt-1 font-serif text-sm font-bold text-gold">
                        {formatPrice(p.price)}
                      </span>
                      <div className="mt-auto flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            addItem({
                              id: p.id,
                              name: p.name,
                              price: p.price,
                              oldPrice: p.oldPrice,
                              image: p.images[0],
                              color: p.colors[0]?.name || "",
                            });
                          }}
                          className="h-8 gap-1.5 rounded-full bg-black text-xs hover:bg-black/90"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 text-gold" /> Panier
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => {
                            setOrderProduct({
                              id: p.id,
                              name: p.name,
                              price: p.price,
                              image: p.images[0],
                            });
                            setOpen(false);
                          }}
                          className="h-8 gap-1.5 rounded-full bg-gold-gradient text-xs font-semibold text-black"
                        >
                          Commander
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
