import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function POST(req: NextRequest) {
  try {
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

    if (!name || !description || !category || price == null) {
      return NextResponse.json(
        { error: "Nom, description, catégorie et prix sont requis." },
        { status: 400 }
      );
    }

    let slug = slugify(name);
    // Ensure unique slug
    let suffix = 1;
    while (await db.product.findUnique({ where: { slug } })) {
      slug = `${slugify(name)}-${suffix++}`;
    }

    const product = await db.product.create({
      data: {
        name,
        slug,
        description,
        category,
        price: Number(price),
        oldPrice: oldPrice ? Number(oldPrice) : null,
        stockQty: stockQty ? Number(stockQty) : 0,
        sku: sku || null,
        images: JSON.stringify(images || []),
        colors: JSON.stringify(colors || []),
        sizes: JSON.stringify(sizes || []),
        badge: badge || null,
        isBestSeller: !!isBestSeller,
        isPromotion: !!isPromotion,
        isNew: !!isNew,
        pinned: !!pinned,
        inStock: inStock !== undefined ? !!inStock : true,
        featured: !!pinned,
      },
    });

    return NextResponse.json({ success: true, product: { id: product.id } });
  } catch (error) {
    console.error("POST /api/admin/products error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
