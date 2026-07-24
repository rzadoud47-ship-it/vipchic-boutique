"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Banknote,
  ShoppingCart,
  Package,
  Star,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart, Cell,
} from "recharts";
import { StatCard } from "@/components/admin/stat-card";
import { formatPrice } from "@/lib/constants";
import { ORDER_STATUS_LABELS, type OrderStatus } from "@/lib/types";

const STATUS_COLORS: Record<string, string> = {
  pending: "#F59E0B", confirmed: "#3B82F6", shipped: "#A855F7", delivered: "#22C55E", cancelled: "#EF4444",
};

export default function AdminStatisticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/stats").then((r) => r.json()).then(setData).catch(console.error);
  }, []);

  if (!data) {
    return <div className="flex h-96 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" /></div>;
  }

  const { stats, salesData, topProducts, statusCounts } = data;
  const statusPie = Object.entries(statusCounts).map(([k, v]) => ({ name: ORDER_STATUS_LABELS[k as OrderStatus], value: v, key: k }));

  // Monthly aggregate from salesData
  const monthlyData = salesData.reduce((acc: any[], d: any) => {
    const monthKey = d.label.split(" ")[1];
    const existing = acc.find((x) => x.month === monthKey);
    if (existing) { existing.sales += d.sales; existing.orders += d.orders; }
    else acc.push({ month: monthKey, sales: d.sales, orders: d.orders });
    return acc;
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-gray-900">Statistiques</h1>
        <p className="mt-1 text-sm text-gray-500">Analyse détaillée des performances de votre boutique</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="CA total" value={formatPrice(stats.revenue)} icon={Banknote} accent="emerald" trend={12} />
        <StatCard label="Commandes" value={stats.totalOrders} icon={ShoppingCart} accent="blue" trend={8} />
        <StatCard label="Produits" value={stats.totalProducts} icon={Package} accent="purple" />
        <StatCard label="Abonnés" value={stats.totalSubscribers} icon={Star} accent="amber" trend={5} />
      </div>

      {/* Sales area */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-1 font-serif text-lg font-bold text-gray-900">Évolution des ventes</h3>
        <p className="mb-4 text-xs text-gray-500">14 derniers jours</p>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={salesData}>
            <defs>
              <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} formatter={(v: number) => [formatPrice(v), "Ventes"]} />
            <Area type="monotone" dataKey="sales" stroke="#22C55E" strokeWidth={2.5} fill="url(#s1)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Orders line */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-1 font-serif text-lg font-bold text-gray-900">Commandes quotidiennes</h3>
          <p className="mb-4 text-xs text-gray-500">Tendance</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
              <Line type="monotone" dataKey="orders" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 3, fill: "#3B82F6" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status pie */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="mb-1 font-serif text-lg font-bold text-gray-900">Répartition des statuts</h3>
          <p className="mb-4 text-xs text-gray-500">Toutes commandes</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={statusPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {statusPie.map((e: any) => <Cell key={e.key} fill={STATUS_COLORS[e.key]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top products bar */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-1 font-serif text-lg font-bold text-gray-900">Top produits par ventes</h3>
        <p className="mb-4 text-xs text-gray-500">Quantités vendues</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topProducts} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} allowDecimals={false} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} width={120} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB", fontSize: 12 }} cursor={{ fill: "#F9FAFB" }} />
            <Bar dataKey="count" fill="#22C55E" radius={[0, 6, 6, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
