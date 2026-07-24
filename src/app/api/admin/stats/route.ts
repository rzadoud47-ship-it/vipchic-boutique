import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [products, orders, deliveryFees, subscribers] = await Promise.all([
      db.product.findMany(),
      db.order.findMany({ orderBy: { createdAt: "desc" } }),
      db.deliveryFee.findMany({ orderBy: { code: "asc" } }),
      db.subscriber.count(),
    ]);

    const totalOrders = orders.length;
    const totalProducts = products.length;
    const promotionProducts = products.filter((p) => p.isPromotion).length;
    const bestSellerProducts = products.filter((p) => p.isBestSeller).length;
    const pinnedProducts = products.filter((p) => p.pinned).length;
    const revenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.totalPrice, 0);

    const now = new Date();
    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - 7);
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const ordersToday = orders.filter((o) => new Date(o.createdAt) >= startOfToday).length;
    const ordersThisWeek = orders.filter((o) => new Date(o.createdAt) >= startOfWeek).length;
    const ordersThisMonth = orders.filter((o) => new Date(o.createdAt) >= startOfMonth).length;

    // Sales over last 14 days
    const salesData: { date: string; label: string; sales: number; orders: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const next = new Date(d);
      next.setDate(d.getDate() + 1);
      const dayOrders = orders.filter((o) => {
        const od = new Date(o.createdAt);
        return od >= d && od < next && o.status !== "cancelled";
      });
      salesData.push({
        date: d.toISOString().slice(0, 10),
        label: d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" }),
        sales: dayOrders.reduce((s, o) => s + o.totalPrice, 0),
        orders: dayOrders.length,
      });
    }

    // Top selling products
    const productSales: Record<string, { name: string; count: number; revenue: number; image: string }> = {};
    for (const o of orders) {
      if (o.status === "cancelled") continue;
      if (!productSales[o.productName]) {
        const p = products.find((pr) => pr.name === o.productName);
        productSales[o.productName] = {
          name: o.productName,
          count: 0,
          revenue: 0,
          image: p ? JSON.parse(p.images)[0] : "",
        };
      }
      productSales[o.productName].count += o.quantity;
      productSales[o.productName].revenue += o.totalPrice;
    }
    const topProducts = Object.values(productSales)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Recent orders
    const recentOrders = orders.slice(0, 6).map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      fullName: o.fullName,
      productName: o.productName,
      totalPrice: o.totalPrice,
      status: o.status,
      createdAt: o.createdAt.toISOString(),
    }));

    // Order status distribution
    const statusCounts: Record<string, number> = {
      pending: 0,
      confirmed: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0,
    };
    for (const o of orders) {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
    }

    return NextResponse.json({
      stats: {
        totalOrders,
        totalProducts,
        promotionProducts,
        bestSellerProducts,
        pinnedProducts,
        revenue,
        ordersToday,
        ordersThisWeek,
        ordersThisMonth,
        totalSubscribers: subscribers,
      },
      salesData,
      topProducts,
      recentOrders,
      statusCounts,
      deliveryFees,
    });
  } catch (error) {
    console.error("GET /api/admin/stats error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
