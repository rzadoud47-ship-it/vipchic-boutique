"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Eye,
  Phone,
  MapPin,
  Package,
  Calendar,
  Truck,
  Building2,
  Home,
  User,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/constants";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, type Order, type OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUSES: OrderStatus[] = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function AdminOrdersPage() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (search) {
        const q = search.toLowerCase();
        if (!o.orderNumber.toLowerCase().includes(q) && !o.fullName.toLowerCase().includes(q) && !o.phone.includes(q)) return false;
      }
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      return true;
    });
  }, [orders, search, statusFilter]);

  const updateStatus = async (id: string, status: OrderStatus) => {
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
        if (selectedOrder?.id === id) setSelectedOrder({ ...selectedOrder, status });
        toast({ title: "Statut mis à jour", description: `Commande marquée comme « ${ORDER_STATUS_LABELS[status]} ».` });
      }
    } catch {
      toast({ title: "Erreur", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-gray-900">Commandes</h1>
        <p className="mt-1 text-sm text-gray-500">{orders.length} commande(s) au total</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par n° commande, client, téléphone..."
            className="rounded-xl border-gray-200 bg-gray-50 pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px] rounded-xl border-gray-200 bg-gray-50">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>{ORDER_STATUS_LABELS[s]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50 text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-4 py-3.5 font-semibold">N° Commande</th>
                <th className="px-4 py-3.5 font-semibold">Client</th>
                <th className="hidden px-4 py-3.5 font-semibold lg:table-cell">Téléphone</th>
                <th className="hidden px-4 py-3.5 font-semibold xl:table-cell">Wilaya</th>
                <th className="hidden px-4 py-3.5 font-semibold md:table-cell">Produit</th>
                <th className="px-4 py-3.5 font-semibold">Montant</th>
                <th className="px-4 py-3.5 font-semibold">Statut</th>
                <th className="hidden px-4 py-3.5 font-semibold sm:table-cell">Date</th>
                <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} className="px-4 py-20 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin text-emerald-500" /></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={9} className="px-4 py-20 text-center text-gray-400">Aucune commande</td></tr>
              ) : (
                filtered.map((o, idx) => (
                  <motion.tr
                    key={o.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.02, 0.4) }}
                    className="border-b border-gray-50 transition-colors hover:bg-gray-50/50"
                  >
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-gray-900">{o.orderNumber}</td>
                    <td className="px-4 py-3 font-medium text-gray-700">{o.fullName}</td>
                    <td className="hidden px-4 py-3 text-gray-600 lg:table-cell">{o.phone}</td>
                    <td className="hidden px-4 py-3 text-gray-600 xl:table-cell">{o.wilaya}</td>
                    <td className="hidden px-4 py-3 text-gray-600 md:table-cell max-w-[180px] truncate">{o.productName}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{formatPrice(o.totalPrice)}</td>
                    <td className="px-4 py-3">
                      <Select value={o.status} onValueChange={(v) => updateStatus(o.id, v as OrderStatus)}>
                        <SelectTrigger className={cn("h-7 w-[130px] rounded-full border px-2 py-0 text-[11px] font-semibold", ORDER_STATUS_COLORS[o.status])}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUSES.map((s) => (
                            <SelectItem key={s} value={s}>{ORDER_STATUS_LABELS[s]}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="hidden px-4 py-3 text-xs text-gray-500 sm:table-cell">
                      {new Date(o.createdAt).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => setSelectedOrder(o)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={(o) => !o && setSelectedOrder(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-2xl">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-serif text-2xl">
                  Commande
                  <span className="font-mono text-sm text-emerald-600">{selectedOrder.orderNumber}</span>
                </DialogTitle>
                <DialogDescription>
                  Créée le {new Date(selectedOrder.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} à {new Date(selectedOrder.createdAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                </DialogDescription>
              </DialogHeader>

              {/* Status selector */}
              <div className="rounded-xl border border-gray-200 p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Statut de la commande</p>
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selectedOrder.id, s)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                        selectedOrder.status === s
                          ? ORDER_STATUS_COLORS[s] + " ring-2 ring-offset-1 ring-current"
                          : "border-gray-200 text-gray-500 hover:border-gray-300"
                      )}
                    >
                      {ORDER_STATUS_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Client info */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoCard icon={User} label="Client" value={selectedOrder.fullName} />
                <InfoCard icon={Phone} label="Téléphone" value={selectedOrder.phone} />
                <InfoCard icon={MapPin} label="Wilaya" value={selectedOrder.wilaya} />
                <InfoCard icon={Home} label="Adresse" value={selectedOrder.address} />
                <InfoCard
                  icon={Truck}
                  label="Livraison"
                  value={selectedOrder.deliveryMode === "domicile" ? "À domicile" : "Bureau de livraison"}
                />
                <InfoCard icon={Calendar} label="Date" value={new Date(selectedOrder.createdAt).toLocaleDateString("fr-FR", { dateStyle: "long" })} />
              </div>

              <Separator />

              {/* Product */}
              <div className="rounded-xl border border-gray-200 p-4">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  <Package className="h-3.5 w-3.5" /> Produit commandé
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{selectedOrder.productName}</p>
                    <p className="text-xs text-gray-500">
                      Couleur: {selectedOrder.color}
                      {selectedOrder.size && ` · Taille: ${selectedOrder.size}`}
                      {` · Quantité: ${selectedOrder.quantity}`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div className="rounded-xl bg-gray-50 p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Prix unitaire</span>
                    <span className="font-medium">{formatPrice(selectedOrder.unitPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Quantité</span>
                    <span className="font-medium">× {selectedOrder.quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Frais de livraison</span>
                    <span className="font-medium">{formatPrice(selectedOrder.deliveryFee)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Total à payer</span>
                    <span className="font-serif text-xl font-bold text-emerald-600">{formatPrice(selectedOrder.totalPrice)}</span>
                  </div>
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="mb-1 text-xs font-semibold text-amber-700">Notes du client</p>
                  <p className="text-sm text-amber-800">{selectedOrder.notes}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  asChild
                  className="flex-1 gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600"
                >
                  <a href={`https://wa.me/${selectedOrder.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Bonjour ${selectedOrder.fullName}, votre commande ${selectedOrder.orderNumber}...`)}`} target="_blank" rel="noopener noreferrer">
                    <Phone className="h-4 w-4" /> Contacter le client
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 gap-2 rounded-xl"
                  onClick={() => setSelectedOrder(null)}
                >
                  Fermer
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-200 p-3">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
        <Icon className="h-3 w-3" /> {label}
      </p>
      <p className="mt-1 text-sm font-medium text-gray-900">{value}</p>
    </div>
  );
}
