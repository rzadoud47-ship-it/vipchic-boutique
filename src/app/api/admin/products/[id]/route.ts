import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await db.product.findUnique({ where: { id } });
    if (!product) {
      return NextResponse.json({ error: "Produit introuvable" }, { status: 404 });
    }
    return NextResponse.json({
      ...product,
      images: JSON.parse(product.images),
      colors: JSON.parse(product.colors),
      sizes: JSON.parse(product.sizes || "[]"),
    });
  } catch (error) {
    console.error("GET product error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const {
      name,
      description,
      category,
      price,
      oldPrice,
      stockQty,
      sku,
      images,
      colors,
      sizes,
      badge,
      isBestSeller,
      isPromotion,
      isNew,
      pinned,
      inStock,
    } = body;

    const existing = await db.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Produit introuvable" }, { status: 404 });
    }

    const data: Record<string, unknown> = {};
    if (name !== undefined) data.name = name;
    if (description !== undefined) data.description = description;
    if (category !== undefined) data.category = category;
    if (price !== undefined) data.price = Number(price);
    if (oldPrice !== undefined) data.oldPrice = oldPrice ? Number(oldPrice) : null;
    if (stockQty !== undefined) data.stockQty = Number(stockQty);
    if (sku !== undefined) data.sku = sku || null;
    if (images !== undefined) data.images = JSON.stringify(images);
    if (colors !== undefined) data.colors = JSON.stringify(colors);
    if (sizes !== undefined) data.sizes = JSON.stringify(sizes);
    if (badge !== undefined) data.badge = badge || null;
    if (isBestSeller !== undefined) data.isBestSeller = !!isBestSeller;
    if (isPromotion !== undefined) data.isPromotion = !!isPromotion;
    if (isNew !== undefined) data.isNew = !!isNew;
    if (pinned !== undefined) {
      data.pinned = !!pinned;
      data.featured = !!pinned;
    }
    if (inStock !== undefined) data.inStock = !!inStock;

    await db.product.update({ where: { id }, data });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT product error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await db.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE product error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
