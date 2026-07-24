"use client";

import { useState, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Save,
  X,
  Upload,
  Link as LinkIcon,
  Star,
  Plus,
  Trash2,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface ColorVariant {
  name: string;
  code: string;
  image?: string;
}

interface ProductFormProps {
  initial?: {
    id: string;
    name: string;
    description: string;
    category: string;
    price: number;
    oldPrice?: number | null;
    stockQty: number;
    sku?: string | null;
    images: string[];
    colors: ColorVariant[];
    sizes: string[];
    badge?: string | null;
    isBestSeller: boolean;
    isPromotion: boolean;
    isNew: boolean;
    pinned: boolean;
    inStock: boolean;
  };
}

const CATEGORIES = [
  { value: "sacs-a-main", label: "Sacs à main" },
  { value: "sacs-bandouliere", label: "Sacs bandoulière" },
  { value: "sacs-de-soiree", label: "Sacs de soirée" },
  { value: "sacs-de-voyage", label: "Sacs de voyage" },
  { value: "portefeuilles", label: "Portefeuilles" },
];

const PRESET_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Unique"];
const PRESET_COLORS = [
  { name: "Noir", code: "#0a0a0a" },
  { name: "Blanc", code: "#F8F8F2" },
  { name: "Beige", code: "#D2B48C" },
  { name: "Rouge", code: "#B91C1C" },
  { name: "Bordeaux", code: "#5C1A1B" },
  { name: "Brun", code: "#6B4423" },
  { name: "Nude", code: "#E8C9B0" },
  { name: "Or", code: "#D4AF37" },
  { name: "Rose", code: "#F472B6" },
  { name: "Bleu", code: "#2563EB" },
  { name: "Vert", code: "#16A34A" },
  { name: "Violet", code: "#9333EA" },
];

export function ProductForm({ initial }: ProductFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const colorFileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [category, setCategory] = useState(initial?.category || "sacs-a-main");
  const [price, setPrice] = useState(initial?.price?.toString() || "");
  const [oldPrice, setOldPrice] = useState(initial?.oldPrice?.toString() || "");
  const [stockQty, setStockQty] = useState(initial?.stockQty?.toString() || "10");
  const [sku, setSku] = useState(initial?.sku || "");
  const [images, setImages] = useState<string[]>(initial?.images || []);
  const [mainImageIdx, setMainImageIdx] = useState(0);
  const [urlInput, setUrlInput] = useState("");
  const [colors, setColors] = useState<ColorVariant[]>(initial?.colors || []);
  const [sizes, setSizes] = useState<string[]>(initial?.sizes || []);
  const [badge, setBadge] = useState(initial?.badge || "none");
  const [isBestSeller, setIsBestSeller] = useState(initial?.isBestSeller || false);
  const [isPromotion, setIsPromotion] = useState(initial?.isPromotion || false);
  const [isNew, setIsNew] = useState(initial?.isNew || false);
  const [pinned, setPinned] = useState(initial?.pinned || false);
  const [inStock, setInStock] = useState(initial?.inStock ?? true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [colorImageFor, setColorImageFor] = useState<number | null>(null);

  // Image handlers
  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.url) {
          setImages((prev) => [...prev, data.url]);
        }
      }
      toast({ title: "Images ajoutées", description: `${files.length} image(s) uploadée(s).` });
    } catch {
      toast({ title: "Erreur d'upload", variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const addUrlImage = () => {
    if (!urlInput.trim()) return;
    setImages((prev) => [...prev, urlInput.trim()]);
    setUrlInput("");
  };

  const removeImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
    if (mainImageIdx >= idx && mainImageIdx > 0) setMainImageIdx(mainImageIdx - 1);
  };

  // Color handlers
  const addPresetColor = (preset: { name: string; code: string }) => {
    if (colors.some((c) => c.name === preset.name)) return;
    setColors((prev) => [...prev, { ...preset }]);
  };

  const addCustomColor = () => {
    setColors((prev) => [...prev, { name: "Nouvelle couleur", code: "#000000" }]);
  };

  const updateColor = (idx: number, field: keyof ColorVariant, value: string) => {
    setColors((prev) => prev.map((c, i) => (i === idx ? { ...c, [field]: value } : c)));
  };

  const removeColor = (idx: number) => {
    setColors((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleColorImageUpload = async (idx: number, files: FileList | null) => {
    if (!files || !files[0]) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", files[0]);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.url) {
        updateColor(idx, "image", data.url);
      }
    } catch {
      toast({ title: "Erreur d'upload", variant: "destructive" });
    } finally {
      setUploading(false);
      if (colorFileInputRef.current) colorFileInputRef.current.value = "";
      setColorImageFor(null);
    }
  };

  // Size handlers
  const toggleSize = (s: string) => {
    setSizes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  // Submit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !price) {
      toast({ title: "Champs requis manquants", description: "Nom, description et prix sont obligatoires.", variant: "destructive" });
      return;
    }
    if (images.length === 0) {
      toast({ title: "Image requise", description: "Ajoutez au moins une image.", variant: "destructive" });
      return;
    }

    setSaving(true);
    // Reorder images so main is first
    const orderedImages = [images[mainImageIdx], ...images.filter((_, i) => i !== mainImageIdx)];

    const payload = {
      name,
      description,
      category,
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : null,
      stockQty: Number(stockQty),
      sku,
      images: orderedImages,
      colors,
      sizes,
      badge: badge === "none" ? null : badge,
      isBestSeller,
      isPromotion,
      isNew,
      pinned,
      inStock,
    };

    try {
      const url = initial
        ? `/api/admin/products/${initial.id}`
        : "/api/admin/products";
      const res = await fetch(url, {
        method: initial ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast({
        title: initial ? "Produit mis à jour" : "Produit ajouté",
        description: initial ? "Les modifications ont été enregistrées." : "Le produit a été ajouté au catalogue.",
      });
      router.push("/admin/products");
      router.refresh();
    } catch {
      toast({ title: "Erreur", description: "Une erreur est survenue.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Back */}
      <div className="flex items-center justify-between">
        <Button type="button" variant="ghost" onClick={() => router.back()} className="gap-2">
          <X className="h-4 w-4" /> Retour
        </Button>
        <Button type="submit" disabled={saving} className="gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {initial ? "Enregistrer" : "Publier le produit"}
        </Button>
      </div>

      <h1 className="font-serif text-3xl font-bold text-gray-900">
        {initial ? "Modifier le produit" : "Ajouter un produit"}
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Info */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-serif text-lg font-bold text-gray-900">Informations</h2>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Nom du produit *</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Sac Augusta Noir" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label>Description *</Label>
                <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Décrivez le produit..." className="min-h-[100px] rounded-xl resize-none" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Catégorie *</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((c) => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Référence SKU</Label>
                  <Input value={sku} onChange={(e) => setSku(e.target.value)} placeholder="Ex: VIP-AUG-001" className="rounded-xl" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Prix normal (DZD) *</Label>
                  <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="12500" className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>Prix promo (DZD)</Label>
                  <Input type="number" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} placeholder="16500" className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>Stock</Label>
                  <Input type="number" value={stockQty} onChange={(e) => setStockQty(e.target.value)} placeholder="10" className="rounded-xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-gray-900">Images</h2>
              <span className="text-xs text-gray-400">{images.length} image(s)</span>
            </div>

            {/* Upload zone */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleFileUpload(e.dataTransfer.files); }}
              className="mb-4 flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center transition-colors hover:border-emerald-300 hover:bg-emerald-50/30"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Glissez vos images ici ou{" "}
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="font-semibold text-emerald-600 hover:underline">
                    parcourir
                  </button>
                </p>
                <p className="mt-1 text-xs text-gray-400">PNG, JPG jusqu'à 5MB</p>
              </div>
            </div>

            {/* URL add */}
            <div className="mb-4 flex gap-2">
              <div className="relative flex-1">
                <LinkIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addUrlImage())}
                  placeholder="Ajouter via URL..."
                  className="rounded-xl pl-10"
                />
              </div>
              <Button type="button" onClick={addUrlImage} variant="outline" className="gap-2 rounded-xl">
                <Plus className="h-4 w-4" /> Ajouter
              </Button>
            </div>

            {/* Image grid */}
            {images.length > 0 && (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {images.map((img, idx) => (
                  <div key={idx} className={cn(
                    "group relative aspect-square overflow-hidden rounded-xl border-2",
                    idx === mainImageIdx ? "border-emerald-500" : "border-gray-200"
                  )}>
                    <img src={img} alt="" className="h-full w-full object-cover" />
                    {idx === mainImageIdx && (
                      <span className="absolute left-1.5 top-1.5 rounded-md bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        Principale
                      </span>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                      {idx !== mainImageIdx && (
                        <button
                          type="button"
                          onClick={() => setMainImageIdx(idx)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-gray-700 hover:bg-white"
                          title="Définir comme principale"
                        >
                          <Star className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-red-600 hover:bg-white"
                        title="Supprimer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {images.length === 0 && (
              <div className="flex flex-col items-center gap-2 py-8 text-gray-400">
                <ImageIcon className="h-10 w-10" />
                <p className="text-sm">Aucune image ajoutée</p>
              </div>
            )}
          </div>

          {/* Colors */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-gray-900">Variantes — Couleurs</h2>
              <Button type="button" size="sm" variant="outline" onClick={addCustomColor} className="gap-2 rounded-xl">
                <Plus className="h-3.5 w-3.5" /> Couleur personnalisée
              </Button>
            </div>

            {/* Preset colors */}
            <div className="mb-4 flex flex-wrap gap-2">
              {PRESET_COLORS.map((c) => {
                const added = colors.some((x) => x.name === c.name);
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => addPresetColor(c)}
                    disabled={added}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all",
                      added ? "border-gray-200 bg-gray-50 text-gray-300" : "border-gray-200 hover:border-emerald-300 hover:bg-emerald-50"
                    )}
                  >
                    <span className="h-3 w-3 rounded-full border border-black/10" style={{ backgroundColor: c.code }} />
                    {c.name}
                  </button>
                );
              })}
            </div>

            <Separator className="mb-4" />

            {/* Color list */}
            {colors.length === 0 ? (
              <p className="py-4 text-center text-sm text-gray-400">Aucune couleur ajoutée</p>
            ) : (
              <div className="space-y-3">
                {colors.map((c, idx) => (
                  <div key={idx} className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 p-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={c.code}
                        onChange={(e) => updateColor(idx, "code", e.target.value)}
                        className="h-9 w-9 cursor-pointer rounded-lg border border-gray-200"
                      />
                      <Input
                        value={c.name}
                        onChange={(e) => updateColor(idx, "name", e.target.value)}
                        placeholder="Nom couleur"
                        className="w-32 rounded-xl"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      {c.image ? (
                        <div className="relative h-9 w-9 overflow-hidden rounded-lg">
                          <img src={c.image} alt="" className="h-full w-full object-cover" />
                        </div>
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-300">
                          <ImageIcon className="h-4 w-4" />
                        </div>
                      )}
                      <input
                        ref={colorImageFor === idx ? colorFileInputRef : undefined}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleColorImageUpload(idx, e.target.files)}
                        className="hidden"
                      />
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => { setColorImageFor(idx); colorFileInputRef.current?.click(); }}
                        className="gap-1.5 rounded-lg text-xs"
                      >
                        <Upload className="h-3 w-3" /> Image
                      </Button>
                      <Input
                        value={c.image || ""}
                        onChange={(e) => updateColor(idx, "image", e.target.value)}
                        placeholder="URL image (optionnel)"
                        className="w-40 rounded-lg text-xs"
                      />
                    </div>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => removeColor(idx)}
                      className="ml-auto h-8 w-8 rounded-lg text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sizes */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-serif text-lg font-bold text-gray-900">Tailles</h2>
            <div className="flex flex-wrap gap-2">
              {PRESET_SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSize(s)}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-sm font-medium transition-all",
                    sizes.includes(s)
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizes.length > 0 && (
              <p className="mt-3 text-xs text-gray-400">{sizes.length} taille(s) sélectionnée(s)</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Badges / Toggles */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-serif text-lg font-bold text-gray-900">Badges & Statut</h2>
            <div className="space-y-1">
              <ToggleRow label="🔥 En promotion" desc="Afficher le badge promotion" checked={isPromotion} onChange={setIsPromotion} />
              <ToggleRow label="⭐ Best Seller" desc="Mettre en avant" checked={isBestSeller} onChange={setIsBestSeller} />
              <ToggleRow label="📌 Produit épinglé" desc="Mettre en vedette" checked={pinned} onChange={setPinned} />
              <ToggleRow label="✨ Nouveau produit" desc="Badge nouveauté" checked={isNew} onChange={setIsNew} />
              <ToggleRow label="✅ Disponible" desc="En stock et commandable" checked={inStock} onChange={setInStock} />
            </div>
            <Separator className="my-4" />
            <div className="space-y-1.5">
              <Label>Badge d'affichage</Label>
              <Select value={badge} onValueChange={setBadge}>
                <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Aucun</SelectItem>
                  <SelectItem value="promotion">🔥 Promotion</SelectItem>
                  <SelectItem value="new">✨ Nouveau</SelectItem>
                  <SelectItem value="premium">💎 Collection Premium</SelectItem>
                  <SelectItem value="bestseller">🔥 Best Seller</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-serif text-lg font-bold text-gray-900">Aperçu</h2>
            {images.length > 0 ? (
              <img src={images[mainImageIdx]} alt="" className="mb-3 aspect-square w-full rounded-xl object-cover" />
            ) : (
              <div className="mb-3 flex aspect-square w-full items-center justify-center rounded-xl bg-gray-100 text-gray-300">
                <ImageIcon className="h-10 w-10" />
              </div>
            )}
            <p className="font-serif font-bold text-gray-900">{name || "Nom du produit"}</p>
            <p className="text-sm text-emerald-600 font-semibold">{price ? formatPrice(Number(price)) : "—"}</p>
            {oldPrice && <p className="text-xs text-gray-400 line-through">{formatPrice(Number(oldPrice))}</p>}
            <div className="mt-2 flex flex-wrap gap-1">
              {colors.slice(0, 5).map((c, i) => (
                <span key={i} className="h-3 w-3 rounded-full border border-black/10" style={{ backgroundColor: c.code }} title={c.name} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom save bar */}
      <div className="sticky bottom-4 flex justify-end gap-3 rounded-2xl border border-gray-200 bg-white/90 p-4 shadow-lg backdrop-blur">
        <Button type="button" variant="outline" onClick={() => router.back()} className="rounded-xl">Annuler</Button>
        <Button type="submit" disabled={saving} className="gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {initial ? "Enregistrer les modifications" : "Publier le produit"}
        </Button>
      </div>
    </form>
  );
}

function ToggleRow({ label, desc, checked, onChange }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        <p className="text-[11px] text-gray-400">{desc}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-DZ").format(price) + " DZD";
}
