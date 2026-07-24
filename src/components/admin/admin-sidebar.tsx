"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingCart,
  Truck,
  BarChart3,
  Settings,
  LogOut,
  Sparkles,
  Store,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Produits", href: "/admin/products", icon: Package },
  { label: "Ajouter un produit", href: "/admin/products/new", icon: PlusCircle },
  { label: "Commandes", href: "/admin/orders", icon: ShoppingCart },
  { label: "Livraison", href: "/admin/delivery", icon: Truck },
  { label: "Statistiques", href: "/admin/statistics", icon: BarChart3 },
  { label: "Paramètres", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    if (href === "/admin/products" && pathname.startsWith("/admin/products/")) {
      return pathname !== "/admin/products/new";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-gray-100 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="font-serif text-base font-bold leading-none text-gray-900">
            VIP Chic
          </p>
          <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
            Admin Panel
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Menu principal
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] transition-colors",
                  active ? "text-emerald-600" : "text-gray-400 group-hover:text-gray-600"
                )}
              />
              {item.label}
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-500" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-100 p-3">
        <Link
          href="/"
          target="_blank"
          className="group flex items-center gap-3 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-700 transition-all hover:bg-emerald-100"
        >
          <Store className="h-[18px] w-[18px] text-emerald-600" />
          Voir la boutique
          <ExternalLink className="ml-auto h-3.5 w-3.5 text-emerald-500 opacity-0 transition-opacity group-hover:opacity-100" />
        </Link>
        <Link
          href="/"
          className="group mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition-all hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-[18px] w-[18px] text-gray-400 group-hover:text-red-500" />
          Déconnexion
        </Link>
        <div className="mt-2 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 p-3 text-white">
          <p className="text-xs font-semibold">Boutique VIP Chic</p>
          <p className="mt-0.5 text-[10px] text-gray-300">
            Gérez votre boutique de luxe en toute simplicité
          </p>
        </div>
      </div>
    </div>
  );
}
