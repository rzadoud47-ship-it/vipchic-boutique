"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Package,
  Tag,
  Flame,
  Pin,
  Banknote,
  CalendarDays,
  CalendarRange,
  Calendar,
  ArrowUpRight,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { StatCard } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/constants";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, type OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Stats {
  totalOrders: number;
  totalProducts: number;
  promotionProducts: number;
  bestSellerProducts: number;
  pinnedProducts: number;
  revenue: number;
  ordersToday: number;
  ordersThisWeek: number;
  ordersThisMonth: number;
  totalSubscribers: number;
}

const STATUS_PIE_COLORS: Record<string, string> = {
  pending: "#F59E0B",
  confirmed: "#3B82F6",
  shipped: "#A855F7",
  delivered: "#22C55E",
  cancelled: "#EF4444",
};

export default function AdminDashboard() {
  const [data, setData] = useState<{
    stats: Stats;
    salesData: { label: string; sales: number; orders: number }[];
    topProducts: { name: string; count: number; revenue: number; image: string }[];
    recentOrders: {
      id: string;
      orderNumber: string;
      fullName: string;
      productName: string;
      totalPrice: number;
      status: OrderStatus;
      createdAt: string;
    }[];
    statusCounts: Record<string, number>;
  } | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  const { stats, salesData, topProducts, recentOrders, statusCounts } = data;
  const statusPieData = Object.entries(statusCounts).map(([name, value]) => ({
    name: ORDER_STATUS_LABELS[name as OrderStatus] || name,
    value,
    key: name,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Vue d'ensemble de votre boutique — {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button className="gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600">
            Ajouter un produit
          </Button>
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Commandes totales" value={stats.totalOrders} icon={ShoppingCart} accent="emerald" trend={12} trendLabel="vs mois dernier" delay={0} />
        <StatCard label="Chiffre d'affaires" value={formatPrice(stats.revenue)} icon={Banknote} accent="blue" trend={8} trendLabel="vs mois dernier" delay={0.05} />
        <StatCard label="Produits" value={stats.totalProducts} icon={Package} accent="purple" delay={0.1} />
        <StatCard label="Abonnés" value={stats.totalSubscribers} icon={Users} accent="amber" delay={0.15} />
        <StatCard label="En promotion" value={stats.promotionProducts} icon={Tag} accent="amber" delay={0.2} />
        <StatCard label="Best Sellers" value={stats.bestSellerProducts} icon={Flame} accent="emerald" delay={0.25} />
        <StatCard label="Produits épinglés" value={stats.pinnedProducts} icon={Pin} accent="blue" delay={0.3} />
        <StatCard label="Commandes du mois" value={stats.ordersThisMonth} icon={CalendarDays} accent="purple" delay={0.35} />
      </div>

      {/* Secondary stat row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Commandes aujourd'hui" value={stats.ordersToday} icon={Calendar} accent="emerald" delay={0} />
        <StatCard label="Cette semaine" value={stats.ordersThisWeek} icon={CalendarRange} accent="blue" delay={0.05} />
        <StatCard label="Ce mois" value={stats.ordersThisMonth} icon={CalendarDays} accent="purple" delay={0.1} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Sales chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900">Ventes</h3>
              <p className="text-xs text-gray-500">14 derniers jours</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700">+12.5%</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={salesData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #E5E7EB",
                  fontSize: 12,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                }}
                formatter={(v: number) => [formatPrice(v), "Ventes"]}
              />
              <Area type="monotone" dataKey="sales" stroke="#22C55E" strokeWidth={2.5} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Status pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <h3 className="font-serif text-lg font-bold text-gray-900">Statut des commandes</h3>
          <p className="text-xs text-gray-500">Répartition actuelle</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={statusPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {statusPieData.map((entry) => (
                  <Cell key={entry.key} fill={STATUS_PIE_COLORS[entry.key] || "#9CA3AF"} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {statusPieData.map((s) => (
              <div key={s.key} className="flex items-center gap-2 text-xs">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: STATUS_PIE_COLORS[s.key] }} />
                <span className="text-gray-600">{s.name}</span>
                <span className="ml-auto font-semibold text-gray-900">{s.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Orders bar chart + Top products */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <h3 className="font-serif text-lg font-bold text-gray-900">Commandes</h3>
          <p className="text-xs text-gray-500">Nombre de commandes par jour</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={salesData} margin={{ top: 10, right: 5, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} cursor={{ fill: "#F9FAFB" }} />
              <Bar dataKey="orders" fill="#22C55E" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Top products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <h3 className="font-serif text-lg font-bold text-gray-900">Top produits</h3>
          <p className="text-xs text-gray-500">Les plus vendus</p>
          <div className="mt-4 space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-600">
                  {i + 1}
                </span>
                {p.image && (
                  <img src={p.image} alt="" className="h-9 w-9 rounded-lg object-cover" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-gray-900">{p.name}</p>
                  <p className="text-[11px] text-gray-400">{p.count} vendus</p>
                </div>
                <span className="text-xs font-bold text-emerald-600">{formatPrice(p.revenue)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="rounded-2xl border border-gray-200 bg-white shadow-sm"
      >
        <div className="flex items-center justify-between border-b border-gray-100 p-6">
          <div>
            <h3 className="font-serif text-lg font-bold text-gray-900">Commandes récentes</h3>
            <p className="text-xs text-gray-500">Dernières commandes passées</p>
          </div>
          <Link href="/admin/orders">
            <Button variant="ghost" size="sm" className="gap-1 text-emerald-600 hover:bg-emerald-50">
              Voir tout <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs uppercase tracking-wider text-gray-400">
                <th className="px-6 py-3 font-semibold">Commande</th>
                <th className="px-6 py-3 font-semibold">Client</th>
                <th className="hidden px-6 py-3 font-semibold md:table-cell">Produit</th>
                <th className="px-6 py-3 font-semibold">Montant</th>
                <th className="px-6 py-3 font-semibold">Statut</th>
                <th className="hidden px-6 py-3 font-semibold sm:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-b border-gray-50 transition-colors hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs font-semibold text-gray-900">{o.orderNumber}</td>
                  <td className="px-6 py-4 font-medium text-gray-700">{o.fullName}</td>
                  <td className="hidden px-6 py-4 text-gray-600 md:table-cell max-w-[200px] truncate">{o.productName}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{formatPrice(o.totalPrice)}</td>
                  <td className="px-6 py-4">
                    <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", ORDER_STATUS_COLORS[o.status])}>
                      {ORDER_STATUS_LABELS[o.status]}
                    </span>
                  </td>
                  <td className="hidden px-6 py-4 text-xs text-gray-500 sm:table-cell">
                    {new Date(o.createdAt).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
