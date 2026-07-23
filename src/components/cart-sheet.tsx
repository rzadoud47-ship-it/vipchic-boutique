"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag, X, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCart, useUI } from "@/lib/store";
import { formatPrice } from "@/lib/constants";

export function CartSheet() {
  const isOpen = useCart((s) => s.isOpen);
  const setOpen = useCart((s) => s.setOpen);
  const items = useCart((s) => s.items);
  const updateQty = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const clearCart = useCart((s) => s.clearCart);
  const setOrderProduct = useUI((s) => s.setOrderProduct);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  // Checkout — opens order form with a synthetic "cart" product
  const handleCheckout = () => {
    if (items.length === 0) return;
    if (items.length === 1) {
      setOrderProduct({
        id: items[0].id,
        name: items[0].name,
        price: items[0].price,
        image: items[0].image,
      });
    } else {
      // Multi-item: create a cart summary order
      setOrderProduct({
        id: "cart-multi",
        name: `Panier VIP Chic (${totalItems} article${totalItems > 1 ? "s" : ""})`,
        price: total,
        image: items[0].image,
      });
    }
    setOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col bg-background sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-serif text-xl">
            <ShoppingBag className="h-5 w-5 text-gold" />
            Votre panier
            {totalItems > 0 && (
              <span className="rounded-full bg-gold/10 px-2 py-0.5 text-xs font-semibold text-gold">
                {totalItems}
              </span>
            )}
          </SheetTitle>
          <SheetDescription>
            {items.length === 0
              ? "Votre panier est vide pour le moment."
              : `${totalItems} article${totalItems > 1 ? "s" : ""} dans votre panier`}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="h-9 w-9 text-muted-foreground" />
            </div>
            <div>
              <p className="font-serif text-lg font-semibold">Panier vide</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Découvrez notre collection et trouvez le sac parfait.
              </p>
            </div>
            <Button
              asChild
              onClick={() => setOpen(false)}
              className="btn-shine gap-2 rounded-full bg-gold-gradient text-black"
            >
              <a href="#collection">Voir la collection <ArrowRight className="h-4 w-4" /></a>
            </Button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="mt-4 flex-1 overflow-y-auto pr-1">
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.color}`}
                    className="flex gap-3 rounded-2xl border border-border bg-card p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-sm font-semibold leading-tight">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Couleur: {item.color}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id, item.color)}
                          className="text-muted-foreground hover:text-red-500"
                          aria-label="Retirer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full border border-border p-0.5">
                          <button
                            onClick={() => updateQty(item.id, item.color, item.quantity - 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-accent"
                            aria-label="Diminuer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.id, item.color, item.quantity + 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-accent"
                            aria-label="Augmenter"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-serif text-sm font-bold text-gold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={clearCart}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-border py-2 text-xs text-muted-foreground transition-colors hover:border-red-300 hover:text-red-500"
              >
                <X className="h-3 w-3" /> Vider le panier
              </button>
            </div>

            {/* Footer */}
            <SheetFooter className="mt-4">
              <Separator className="mb-3" />
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Sous-total</span>
                <span className="font-serif text-xl font-bold">
                  {formatPrice(total)}
                </span>
              </div>
              <p className="mb-3 text-center text-[11px] text-muted-foreground">
                + frais de livraison (calculés selon votre wilaya à la commande)
              </p>
              <Button
                onClick={handleCheckout}
                className="btn-shine w-full gap-2 rounded-full bg-gold-gradient py-6 text-sm font-semibold text-black hover:opacity-90"
              >
                Commander maintenant <ArrowRight className="h-4 w-4" />
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
