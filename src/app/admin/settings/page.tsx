"use client";

import { useState } from "react";
import { Store, CreditCard, Bell, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [shopName, setShopName] = useState("VIP Chic");
  const [slogan, setSlogan] = useState("L'élégance à chaque détail");
  const [phone, setPhone] = useState("+213 555 123 456");
  const [email, setEmail] = useState("contact@vipchic.dz");
  const [address, setAddress] = useState("Alger, Algérie");
  const [instagram, setInstagram] = useState("@vipchic.dz");
  const [facebook, setFacebook] = useState("VIP Chic Algérie");

  const handleSave = () => {
    toast({ title: "Paramètres enregistrés", description: "Vos modifications ont été sauvegardées." });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-gray-900">Paramètres</h1>
        <p className="mt-1 text-sm text-gray-500">Gérez les informations de votre boutique</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Shop info */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Store className="h-5 w-5 text-emerald-500" />
              <h2 className="font-serif text-lg font-bold text-gray-900">Informations boutique</h2>
            </div>
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Nom de la boutique</Label>
                  <Input value={shopName} onChange={(e) => setShopName(e.target.value)} className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>Slogan</Label>
                  <Input value={slogan} onChange={(e) => setSlogan(e.target.value)} className="rounded-xl" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Téléphone</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-xl" />
                </div>
                <div className="space-y-1.5">
                  <Label>Email</Label>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Adresse</Label>
                <Textarea value={address} onChange={(e) => setAddress(e.target.value)} className="min-h-[60px] rounded-xl resize-none" />
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-emerald-500" />
              <h2 className="font-serif text-lg font-bold text-gray-900">Réseaux sociaux</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Instagram</Label>
                <Input value={instagram} onChange={(e) => setInstagram(e.target.value)} className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label>Facebook</Label>
                <Input value={facebook} onChange={(e) => setFacebook(e.target.value)} className="rounded-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-emerald-500" />
              <h2 className="font-serif text-lg font-bold text-gray-900">Notifications</h2>
            </div>
            <div className="space-y-1">
              {[
                { label: "Nouvelles commandes", desc: "Email + WhatsApp", on: true },
                { label: "Stock faible", desc: "Quand stock < 5", on: true },
                { label: "Nouveaux avis", desc: "Notifications web", on: false },
                { label: "Newsletter", desc: "Résumé hebdomadaire", on: true },
              ].map((n, i) => (
                <div key={i} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{n.label}</p>
                    <p className="text-[11px] text-gray-400">{n.desc}</p>
                  </div>
                  <Switch defaultChecked={n.on} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-emerald-500" />
              <h2 className="font-serif text-lg font-bold text-gray-900">Paiement</h2>
            </div>
            <div className="space-y-2 rounded-xl bg-emerald-50 p-3 text-sm">
              <p className="font-semibold text-emerald-700">✓ Paiement à la livraison</p>
              <p className="text-xs text-emerald-600">Activé — Vos clients paient à la réception</p>
            </div>
          </div>

          <Button onClick={handleSave} className="w-full gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600">
            Enregistrer les paramètres
          </Button>
        </div>
      </div>
    </div>
  );
}
