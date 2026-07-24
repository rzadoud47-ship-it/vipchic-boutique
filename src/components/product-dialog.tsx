"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ShoppingCart,
  Heart,
  Star,
  Truck,
  CreditCard,
  ShieldCheck,
  Minus,
  Plus,
  Check,
  ShoppingBag,
} from "lucide-react";
import { useUI, useCart, useFavorites, type ViewProduct } from "@/lib/store";
import { BADGES, formatPrice } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function ProductDialog() {
  const product = useUI((s) => s.viewProduct);
  const setProduct = useUI((s) => s.setViewProduct);

  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && setProduct(null)}>
      <DialogContent className="max-w-4xl overflow-hidden rounded-3xl border-border p-0 sm:max-w-4xl">
        {product && <ProductDetail key={product.id} product={product} />}
      </DialogContent>
    </Dialog>
  );
}

function ProductDetail({ product }: { product: ViewProduct }) {
  const setProduct = useUI((s) => s.setViewProduct);
  const setOrderProduct = useUI((s) => s.setOrderProduct);
  const addItem = useCart((s) => s.addItem);
  const toggleFav = useFavorites((s) => s.toggle);
  const isFav = useFavorites((s) => s.ids.includes(product.id));

  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState<string>(product.colors[0]?.name || "");
  const [qty, setQty] = useState(1);

  const badge = product.badge
    ? BADGES[product.badge as keyof typeof BADGES]
    : null;
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  const handleOrder = () => {
    setOrderProduct({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
    setProduct(null);
  };

  const handleAddCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        image: product.images[0],
        color,
      },
      qty
    );
    setProduct(null);
  };

  return (
    <div className="grid md:grid-cols-2">
      {/* Gallery */}
      <div className="bg-muted">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.images[activeImg]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          {badge && (
            <span
              className={cn(
                "absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold",
                badge.className
              )}
            >
              {badge.label}
            </span>
          )}
        </div>
        {product.images.length > 1 && (
          <div className="flex gap-2 p-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={cn(
                  "relative h-16 w-16 overflow-hidden rounded-lg border-2 transition-all",
                  i === activeImg ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col p-6 sm:p-8">
        <DialogHeader className="space-y-2 text-left">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-4 w-4",
                  i < Math.round(product.rating)
                    ? "fill-gold text-gold"
                    : "fill-muted text-muted"
                )}
              />
            ))}
            <span className="ml-1 text-xs text-muted-foreground">
              {product.rating.toFixed(1)} · {product.reviewCount} avis
            </span>
          </div>
          <DialogTitle className="font-serif text-2xl font-bold sm:text-3xl">
            {product.name}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {product.description}
          </DialogDescription>
        </DialogHeader>

        {/* Price */}
        <div className="mt-5 flex items-baseline gap-3">
          <span className="font-serif text-3xl font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && product.oldPrice > product.price && (
            <>
              <span className="text-base text-muted-foreground line-through">
                {formatPrice(product.oldPrice)}
              </span>
              <Badge className="bg-red-600 text-white">-{discount}%</Badge>
            </>
          )}
        </div>

        <Separator className="my-5" />

        {/* Colors */}
        <div>
          <p className="mb-2 text-sm font-medium">
            Couleur: <span className="text-gold">{color}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setColor(c.name)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all",
                  c.name === color
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border text-muted-foreground hover:border-gold/50"
                )}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/10"
                  style={{ backgroundColor: c.code }}
                />
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity & stock */}
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="mb-2 text-sm font-medium">Quantité</p>
            <div className="flex items-center gap-2 rounded-full border border-border p-1">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-accent"
                aria-label="Diminuer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stockQty, q + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-accent"
                aria-label="Augmenter"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="text-right">
            {product.inStock ? (
              <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                <Check className="h-4 w-4" /> En stock ({product.stockQty})
              </span>
            ) : (
              <span className="text-sm font-medium text-red-600">Rupture de stock</span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={handleOrder}
            disabled={!product.inStock}
            className="btn-shine flex-1 gap-2 rounded-full bg-gold-gradient py-6 text-sm font-semibold text-black hover:opacity-90"
          >
            <ShoppingBag className="h-4 w-4" />
            Commander maintenant
          </Button>
          <Button
            onClick={handleAddCart}
            disabled={!product.inStock}
            variant="outline"
            className="btn-shine gap-2 rounded-full border-border py-6 hover:border-gold hover:text-gold"
          >
            <ShoppingCart className="h-4 w-4" />
            Panier
          </Button>
          <Button
            onClick={() => toggleFav(product.id)}
            variant="outline"
            size="icon"
            className="h-[52px] w-[52px] rounded-full border-border hover:border-red-400 hover:text-red-500"
            aria-label="Favoris"
          >
            <Heart className={cn("h-5 w-5", isFav && "fill-red-500 text-red-500")} />
          </Button>
        </div>

        {/* Trust badges */}
        <div className="mt-6 grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col items-center gap-1 rounded-xl bg-secondary/50 p-3">
            <Truck className="h-5 w-5 text-gold" />
            <span className="text-[11px] text-muted-foreground">Livraison rapide</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl bg-secondary/50 p-3">
            <CreditCard className="h-5 w-5 text-gold" />
            <span className="text-[11px] text-muted-foreground">Paiement à la livraison</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl bg-secondary/50 p-3">
            <ShieldCheck className="h-5 w-5 text-gold" />
            <span className="text-[11px] text-muted-foreground">Produit garanti</span>
          </div>
        </div>
      </div>
    </div>
  );
}
