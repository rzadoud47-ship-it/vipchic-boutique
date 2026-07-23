import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const badge = searchParams.get("badge");
    const bestSeller = searchParams.get("bestSeller");
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const color = searchParams.get("color");

    const where: Record<string, unknown> = {};
    if (category && category !== "all") where.category = category;
    if (badge && badge !== "all") where.badge = badge;
    if (bestSeller === "true") where.isBestSeller = true;
    if (featured === "true") where.featured = true;
    if (search) where.name = { contains: search };
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) (where.price as { gte?: number }).gte = Number(minPrice);
      if (maxPrice) (where.price as { lte?: number }).lte = Number(maxPrice);
    }

    const products = await db.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    let result = products.map((p) => ({
      ...p,
      images: JSON.parse(p.images) as string[],
      colors: JSON.parse(p.colors) as string[],
    }));

    if (color && color !== "all") {
      result = result.filter((p) => p.colors.includes(color));
    }

    return NextResponse.json({ products: result });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des produits" },
      { status: 500 }
    );
  }
}
