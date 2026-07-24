"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  MoreHorizontal,
  Pencil,
  Trash2,
  Copy,
  Eye,
  Pin,
  Flame,
  Tag,
  Filter,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function AdminProductsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [promoFilter, setPromoFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== "all" && p.category !== category) return false;
      if (promoFilter === "promotion" && !p.isPromotion) return false;
      if (promoFilter === "bestseller" && !p.isBestSeller) return false;
      if (promoFilter === "pinned" && !p.pinned) return false;
      if (promoFilter === "new" && !p.isNew) return false;
      return true;
    });
  }, [products, search, category, promoFilter]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`/api/admin/products/${deleteId}`, { method: "DELETE" });
      if (res.ok) {
        toast({ title: "Produit supprimé", description: "Le produit a été supprimé avec succès." });
        load();
      }
    } catch {
      toast({ title: "Erreur", description: "Impossible de supprimer.", variant: "destructive" });
    } finally {
      setDeleteId(null);
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/products/${id}/duplicate`, { method: "POST" });
      if (res.ok) {
        toast({ title: "Produit dupliqué", description: "Une copie a été créée." });
        load();
      }
    } catch {
      toast({ title: "Erreur", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-gray-900">Produits</h1>
          <p className="mt-1 text-sm text-gray-500">
            {products.length} produit{products.length > 1 ? "s" : ""} au catalogue
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 rounded-xl">
            <Download className="h-4 w-4" /> Exporter
          </Button>
          <Link href="/admin/products/new">
            <Button className="gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600">
              <Plus className="h-4 w-4" /> Ajouter
            </Button>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un produit..."
            className="rounded-xl border-gray-200 bg-gray-50 pl-10"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-[180px] rounded-xl border-gray-200 bg-gray-50">
            <SelectValue placeholder="Catégorie" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes catégories</SelectItem>
            <SelectItem value="sacs-a-main">Sacs à main</SelectItem>
            <SelectItem value="sacs-bandouliere">Sacs bandoulière</SelectItem>
            <SelectItem value="sacs-de-soiree">Sacs de soirée</SelectItem>
            <SelectItem value="sacs-de-voyage">Sacs de voyage</SelectItem>
            <SelectItem value="portefeuilles">Portefeuilles</SelectItem>
          </SelectContent>
        </Select>
        <Select value={promoFilter} onValueChange={setPromoFilter}>
          <SelectTrigger className="w-[170px] rounded-xl border-gray-200 bg-gray-50">
            <Filter className="mr-1.5 h-3.5 w-3.5" />
            <SelectValue placeholder="Filtre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            <SelectItem value="promotion">🔥 En promotion</SelectItem>
            <SelectItem value="bestseller">⭐ Best Sellers</SelectItem>
            <SelectItem value="pinned">📌 Épinglés</SelectItem>
            <SelectItem value="new">✨ Nouveautés</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50 text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-4 py-3.5 font-semibold">Image</th>
                <th className="px-4 py-3.5 font-semibold">Nom</th>
                <th className="hidden px-4 py-3.5 font-semibold lg:table-cell">Catégorie</th>
                <th className="px-4 py-3.5 font-semibold">Prix</th>
                <th className="hidden px-4 py-3.5 font-semibold md:table-cell">Stock</th>
                <th className="hidden px-4 py-3.5 font-semibold xl:table-cell">Tags</th>
                <th className="hidden px-4 py-3.5 font-semibold lg:table-cell">Date</th>
                <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-4 py-20 text-center text-gray-400">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-20 text-center text-gray-400">
                    Aucun produit trouvé
                  </td>
                </tr>
              ) : (
                filtered.map((p, idx) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.03 }}
                    className="border-b border-gray-50 transition-colors hover:bg-gray-50/50"
                  >
                    <td className="px-4 py-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-12 w-12 rounded-xl object-cover ring-1 ring-gray-200"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-gray-900">{p.name}</p>
                      {p.sku && <p className="font-mono text-[11px] text-gray-400">{p.sku}</p>}
                    </td>
                    <td className="hidden px-4 py-3 text-gray-600 lg:table-cell">
                      <span className="capitalize">{p.category.replace(/-/g, " ")}</span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-gray-900">{formatPrice(p.price)}</p>
                      {p.oldPrice && p.oldPrice > p.price && (
                        <p className="text-[11px] text-gray-400 line-through">{formatPrice(p.oldPrice)}</p>
                      )}
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell">
                      <span className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        p.stockQty > 5 ? "bg-emerald-50 text-emerald-700" : p.stockQty > 0 ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"
                      )}>
                        {p.stockQty} en stock
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 xl:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {p.isPromotion && <span title="Promotion" className="rounded-md bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-600">🔥</span>}
                        {p.isBestSeller && <span title="Best Seller" className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-600">⭐</span>}
                        {p.pinned && <span title="Épinglé" className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600">📌</span>}
                        {p.isNew && <span title="Nouveau" className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600">✨</span>}
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-xs text-gray-500 lg:table-cell">
                      {new Date(p.createdAt).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "2-digit" })}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuItem onClick={() => router.push(`/admin/products/${p.id}`)}>
                            <Pencil className="mr-2 h-4 w-4" /> Modifier
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicate(p.id)}>
                            <Copy className="mr-2 h-4 w-4" /> Dupliquer
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => router.push(`/admin/products/${p.id}?view=true`)}>
                            <Eye className="mr-2 h-4 w-4" /> Voir
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => setDeleteId(p.id)}
                            className="text-red-600 focus:text-red-700 focus:bg-red-50"
                          >
                            <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer ce produit ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. Le produit sera définitivement supprimé de votre catalogue.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
