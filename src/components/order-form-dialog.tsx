"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle2,
  Loader2,
  ShoppingBag,
  Truck,
  Building2,
  Home,
  Phone,
  User,
  MapPin,
  PartyPopper,
  Minus,
  Plus,
  Copy,
  Check,
} from "lucide-react";
import { useUI, useCart } from "@/lib/store";
import { WILAYAS, getDeliveryFee, formatPrice, WHATSAPP_LINK } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import type { OrderResult } from "@/lib/types";
import { cn } from "@/lib/utils";

export function OrderFormDialog() {
  const product = useUI((s) => s.orderProduct);
  const setProduct = useUI((s) => s.setOrderProduct);
  const clearCart = useCart((s) => s.clearCart);
  const { toast } = useToast();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [address, setAddress] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [deliveryMode, setDeliveryMode] = useState<"bureau" | "domicile">("domicile");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<OrderResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Reset on open
  useEffect(() => {
    if (product) {
      setResult(null);
      setQuantity(1);
      setColor("");
      setFullName("");
      setPhone("");
      setWilaya("");
      setAddress("");
      setNotes("");
      setDeliveryMode("domicile");
    }
  }, [product]);

  if (!product) return null;

  const isMulti = product.id === "cart-multi";
  const deliveryFee = wilaya ? getDeliveryFee(wilaya, deliveryMode) : 0;
  const subtotal = product.price * quantity;
  const total = subtotal + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!fullName.trim()) {
      toast({ title: "Nom requis", description: "Veuillez saisir votre nom complet.", variant: "destructive" });
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 9) {
      toast({ title: "Téléphone invalide", description: "Veuillez saisir un numéro valide.", variant: "destructive" });
      return;
    }
    if (!wilaya) {
      toast({ title: "Wilaya requise", description: "Veuillez sélectionner votre wilaya.", variant: "destructive" });
      return;
    }
    if (!address.trim()) {
      toast({ title: "Adresse requise", description: "Veuillez saisir votre adresse.", variant: "destructive" });
      return;
    }
    if (!isMulti && !color) {
      toast({ title: "Couleur requise", description: "Veuillez choisir une couleur.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          wilaya,
          address,
          productId: product.id,
          productName: product.name,
          color: isMulti ? "Mixte" : color,
          quantity,
          deliveryMode,
          unitPrice: product.price,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setResult(data);
      clearCart();
      toast({
        title: "Commande confirmée ✨",
        description: `Votre commande ${data.orderNumber} a été enregistrée.`,
      });
    } catch (err) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyOrderNumber = () => {
    if (result) {
      navigator.clipboard.writeText(result.orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const close = () => {
    setProduct(null);
    setTimeout(() => setResult(null), 300);
  };

  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto rounded-3xl border-border">
        {result ? (
          // ===== Confirmation =====
          <div className="flex flex-col items-center py-8 text-center">
            <DialogDescription className="sr-only">
              Votre commande {result.orderNumber} a été confirmée. Total à payer : {formatPrice(result.totalPrice)}.
            </DialogDescription>
            <div className="relative mb-6">
              <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500">
                <CheckCircle2 className="h-10 w-10 text-white" />
              </div>
            </div>

            <div className="mb-2 flex items-center gap-2 text-gold">
              <PartyPopper className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em]">
                Commande confirmée
              </span>
            </div>

            <h2 className="font-serif text-3xl font-bold">
              Merci <span className="text-gold-gradient">{fullName.split(" ")[0] || "chère cliente"} !</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              Votre commande a bien été enregistrée. Notre équipe vous contactera
              très prochainement au <strong className="text-foreground">{phone}</strong> pour confirmer la livraison.
            </p>

            {/* Order summary card */}
            <div className="mt-6 w-full max-w-md rounded-2xl border border-border bg-card p-5 text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  Numéro de commande
                </span>
                <button
                  onClick={copyOrderNumber}
                  className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  {copied ? "Copié" : "Copier"}
                </button>
              </div>
              <p className="mt-1 font-serif text-lg font-bold text-gold">{result.orderNumber}</p>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Produit</span>
                  <span className="font-medium text-right max-w-[60%]">{product.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantité</span>
                  <span className="font-medium">{quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Wilaya</span>
                  <span className="font-medium">{wilaya}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Livraison ({deliveryMode === "bureau" ? "Bureau" : "Domicile"})</span>
                  <span className="font-medium">{formatPrice(result.deliveryFee)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Total à payer</span>
                  <span className="font-serif text-xl font-bold text-gold">
                    {formatPrice(result.totalPrice)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
              <Truck className="h-4 w-4 shrink-0" />
              <span>Paiement à la livraison · Livraison en 2 à 5 jours</span>
            </div>

            <div className="mt-6 flex w-full max-w-md flex-col gap-2 sm:flex-row">
              <Button
                asChild
                className="btn-shine flex-1 gap-2 rounded-full bg-emerald-600 py-5 text-sm font-semibold hover:bg-emerald-700"
              >
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <Phone className="h-4 w-4" /> Confirmer sur WhatsApp
                </a>
              </Button>
              <Button
                onClick={close}
                variant="outline"
                className="flex-1 rounded-full py-5 hover:border-gold hover:text-gold"
              >
                Continuer mes achats
              </Button>
            </div>
          </div>
        ) : (
          // ===== Order Form =====
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 font-serif text-2xl">
                <ShoppingBag className="h-5 w-5 text-gold" />
                Confirmer ma commande
              </DialogTitle>
              <DialogDescription>
                Remplissez vos informations pour finaliser la commande. Paiement à la livraison.
              </DialogDescription>
            </DialogHeader>

            {/* Product summary */}
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 p-3">
              <img
                src={product.image}
                alt={product.name}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div className="flex-1">
                <p className="font-serif text-sm font-semibold leading-tight">{product.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {isMulti ? "Plusieurs articles" : "Sélection VIP Chic"}
                </p>
              </div>
              <span className="font-serif text-base font-bold text-gold">
                {formatPrice(product.price)}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {/* Nom & Téléphone */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName" className="flex items-center gap-1.5 text-sm">
                    <User className="h-3.5 w-3.5 text-gold" /> Nom complet *
                  </Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex: Amina Benali"
                    className="rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="flex items-center gap-1.5 text-sm">
                    <Phone className="h-3.5 w-3.5 text-gold" /> Téléphone *
                  </Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex: 0555 12 34 56"
                    type="tel"
                    className="rounded-xl"
                    required
                  />
                </div>
              </div>

              {/* Wilaya */}
              <div className="space-y-1.5">
                <Label htmlFor="wilaya" className="flex items-center gap-1.5 text-sm">
                  <MapPin className="h-3.5 w-3.5 text-gold" /> Wilaya *
                </Label>
                <select
                  id="wilaya"
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  required
                  className={cn(
                    "flex h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm",
                    "ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    !wilaya && "text-muted-foreground"
                  )}
                >
                  <option value="">Sélectionnez votre wilaya</option>
                  {WILAYAS.map((w, idx) => (
                    <option key={w} value={w} className="text-foreground">
                      {String(idx + 1).padStart(2, "0")} — {w}
                    </option>
                  ))}
                </select>
              </div>

              {/* Adresse */}
              <div className="space-y-1.5">
                <Label htmlFor="address" className="flex items-center gap-1.5 text-sm">
                  <Home className="h-3.5 w-3.5 text-gold" /> Adresse complète *
                </Label>
                <Textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rue, n°, quartier, commune..."
                  className="min-h-[70px] rounded-xl resize-none"
                  required
                />
              </div>

              {/* Couleur & Quantité (only for single product) */}
              {!isMulti && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label className="text-sm">Couleur *</Label>
                    <div className="flex flex-wrap gap-2">
                      {["Noir", "Beige", "Blanc", "Rouge", "Brun", "Nude", "Bordeaux", "Or"].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setColor(c)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                            color === c
                              ? "border-gold bg-gold/10 text-gold"
                              : "border-border text-muted-foreground hover:border-gold/50"
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm">Quantité</Label>
                    <div className="flex items-center gap-2 rounded-xl border border-input p-1 w-fit">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-accent"
                        aria-label="Diminuer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-accent"
                        aria-label="Augmenter"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Mode de livraison */}
              <div className="space-y-2">
                <Label className="text-sm">Mode de livraison</Label>
                <RadioGroup
                  value={deliveryMode}
                  onValueChange={(v) => setDeliveryMode(v as "bureau" | "domicile")}
                  className="grid grid-cols-2 gap-3"
                >
                  <label
                    htmlFor="bureau"
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-all",
                      deliveryMode === "bureau"
                        ? "border-gold bg-gold/5"
                        : "border-border hover:border-gold/40"
                    )}
                  >
                    <RadioGroupItem value="bureau" id="bureau" className="sr-only" />
                    <Building2 className={cn("h-5 w-5", deliveryMode === "bureau" ? "text-gold" : "text-muted-foreground")} />
                    <div>
                      <p className="text-sm font-medium">Bureau de livraison</p>
                      <p className="text-xs text-muted-foreground">Retrait en agence</p>
                    </div>
                  </label>
                  <label
                    htmlFor="domicile"
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-all",
                      deliveryMode === "domicile"
                        ? "border-gold bg-gold/5"
                        : "border-border hover:border-gold/40"
                    )}
                  >
                    <RadioGroupItem value="domicile" id="domicile" className="sr-only" />
                    <Home className={cn("h-5 w-5", deliveryMode === "domicile" ? "text-gold" : "text-muted-foreground")} />
                    <div>
                      <p className="text-sm font-medium">À domicile</p>
                      <p className="text-xs text-muted-foreground">Livraison chez vous</p>
                    </div>
                  </label>
                </RadioGroup>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <Label htmlFor="notes" className="text-sm">Notes (optionnel)</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Instructions de livraison, meilleur horaire pour vous joindre..."
                  className="min-h-[60px] rounded-xl resize-none"
                />
              </div>

              <Separator />

              {/* Récapitulatif */}
              <div className="rounded-2xl bg-secondary/50 p-4">
                <p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
                  Récapitulatif
                </p>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sous-total ({quantity} × {formatPrice(product.price)})</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Livraison {wilaya ? `(${wilaya})` : ""}</span>
                    <span className="font-medium">
                      {wilaya ? formatPrice(deliveryFee) : "—"}
                    </span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Total à payer</span>
                    <span className="font-serif text-xl font-bold text-gold">
                      {wilaya ? formatPrice(total) : formatPrice(subtotal) + " + liv."}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="btn-shine w-full gap-2 rounded-full bg-gold-gradient py-6 text-sm font-bold text-black hover:opacity-90"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Enregistrement...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Confirmer ma commande
                  </>
                )}
              </Button>

              <p className="text-center text-[11px] text-muted-foreground">
                🔒 Vos informations sont protégées. Paiement à la livraison — aucun paiement en ligne.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
