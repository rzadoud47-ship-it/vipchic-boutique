"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Save, Loader2, Check, Truck, Building2, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { DeliveryFee } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function AdminDeliveryPage() {
  const { toast } = useToast();
  const [fees, setFees] = useState<DeliveryFee[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    fetch("/api/admin/delivery")
      .then((r) => r.json())
      .then((d) => setFees(d.fees || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = fees.filter((f) =>
    f.wilaya.toLowerCase().includes(search.toLowerCase()) ||
    String(f.code).includes(search)
  );

  const updateFee = (id: string, field: "domicile" | "bureau", value: string) => {
    setFees((prev) =>
      prev.map((f) => (f.id === id ? { ...f, [field]: Number(value) || 0 } : f))
    );
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/delivery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fees: fees.map((f) => ({ wilaya: f.wilaya, domicile: f.domicile, bureau: f.bureau })),
        }),
      });
      if (res.ok) {
        toast({ title: "Modifications enregistrées", description: "Les frais de livraison ont été mis à jour pour les 58 wilayas." });
        setDirty(false);
      } else throw new Error();
    } catch {
      toast({ title: "Erreur", description: "Impossible d'enregistrer.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  // Stats
  const avgDomicile = fees.length ? Math.round(fees.reduce((s, f) => s + f.domicile, 0) / fees.length) : 0;
  const avgBureau = fees.length ? Math.round(fees.reduce((s, f) => s + f.bureau, 0) / fees.length) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-gray-900">Frais de livraison</h1>
          <p className="mt-1 text-sm text-gray-500">
            Configurez les frais pour les 58 wilayas d'Algérie
          </p>
        </div>
        <Button
          onClick={handleSave}
          disabled={!dirty || saving}
          className="gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : dirty ? <Save className="h-4 w-4" /> : <Check className="h-4 w-4" />}
          Enregistrer les modifications
        </Button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Wilayas configurées</p>
              <p className="font-serif text-2xl font-bold text-gray-900">{fees.length} / 58</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Moyenne domicile</p>
              <p className="font-serif text-2xl font-bold text-gray-900">{avgDomicile} DA</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Moyenne bureau</p>
              <p className="font-serif text-2xl font-bold text-gray-900">{avgBureau} DA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher une wilaya..."
          className="rounded-xl border-gray-200 bg-white pl-10"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50 text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-4 py-3.5 font-semibold">Code</th>
                <th className="px-4 py-3.5 font-semibold">Wilaya</th>
                <th className="px-4 py-3.5 font-semibold">
                  <span className="flex items-center gap-1.5"><Home className="h-3.5 w-3.5" /> Domicile (DA)</span>
                </th>
                <th className="px-4 py-3.5 font-semibold">
                  <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" /> Bureau (DA)</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={4} className="px-4 py-20 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin text-emerald-500" /></td></tr>
              ) : (
                filtered.map((f, idx) => (
                  <motion.tr
                    key={f.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: Math.min(idx * 0.01, 0.3) }}
                    className="border-b border-gray-50 transition-colors hover:bg-gray-50/50"
                  >
                    <td className="px-4 py-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-600">
                        {f.code}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900">{f.wilaya}</td>
                    <td className="px-4 py-3">
                      <Input
                        type="number"
                        value={f.domicile}
                        onChange={(e) => updateFee(f.id, "domicile", e.target.value)}
                        className="h-9 w-28 rounded-lg border-gray-200"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Input
                        type="number"
                        value={f.bureau}
                        onChange={(e) => updateFee(f.id, "bureau", e.target.value)}
                        className="h-9 w-28 rounded-lg border-gray-200"
                      />
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sticky save bar */}
      {dirty && (
        <div className="sticky bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white/95 p-4 shadow-lg backdrop-blur">
          <p className="text-sm font-medium text-gray-700">
            Vous avez des modifications non enregistrées
          </p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => { window.location.reload(); }} className="rounded-xl">Annuler</Button>
            <Button onClick={handleSave} disabled={saving} className="gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Enregistrer
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
