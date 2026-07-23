"use client";

import { useEffect, useState } from "react";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart, useFavorites, useUI } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Catégories", href: "#categories" },
  { label: "Collection", href: "#collection" },
  { label: "Best Sellers", href: "#best-sellers" },
  { label: "Avis", href: "#avis" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const favCount = useFavorites((s) => s.ids.length);
  const setCartOpen = useCart((s) => s.setOpen);
  const setFavOpen = useFavorites((s) => s.setOpen);
  const setSearchOpen = useUI((s) => s.setSearchOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] border-b border-border"
          : "bg-transparent"
      )}
    >
      {/* Top announcement bar */}
      <div className="bg-black text-center text-[11px] tracking-[0.18em] text-gold py-1.5 uppercase">
        Livraison partout en Algérie · Paiement à la livraison · {` `}
        <span className="shimmer-gold font-semibold">VIP Chic</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Mobile menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn("lg:hidden", scrolled ? "text-foreground" : "text-foreground")}
              aria-label="Menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] bg-background">
            <SheetHeader>
              <SheetTitle className="font-serif text-2xl">
                <span className="text-gold-gradient">VIP</span> Chic
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-accent hover:text-gold transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <a href="#accueil" className="flex items-center gap-2 select-none">
          <span
            className={cn(
              "font-serif text-2xl font-bold tracking-tight transition-colors sm:text-3xl",
              scrolled ? "text-foreground" : "text-foreground"
            )}
          >
            <span className="text-gold-gradient">VIP</span>{" "}
            <span className="font-light">Chic</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "group relative text-sm font-medium tracking-wide transition-colors",
                scrolled ? "text-foreground/80 hover:text-gold" : "text-foreground/90 hover:text-gold"
              )}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(true)}
            aria-label="Rechercher"
            className="relative text-foreground hover:bg-accent hover:text-gold"
          >
            <Search className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setFavOpen(true)}
            aria-label="Favoris"
            className="relative text-foreground hover:bg-accent hover:text-gold"
          >
            <Heart className="h-5 w-5" />
            {favCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-gradient px-1 text-[10px] font-bold text-black">
                {favCount}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCartOpen(true)}
            aria-label="Panier"
            className="relative text-foreground hover:bg-accent hover:text-gold"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-gradient px-1 text-[10px] font-bold text-black">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
