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

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const original = await db.product.findUnique({ where: { id } });
    if (!original) {
      return NextResponse.json({ error: "Produit introuvable" }, { status: 404 });
    }

    let slug = slugify(`${original.name}-copie`);
    let suffix = 1;
    while (await db.product.findUnique({ where: { slug } })) {
      slug = `${slugify(original.name)}-copie-${suffix++}`;
    }

    const copy = await db.product.create({
      data: {
        name: `${original.name} (copie)`,
        slug,
        description: original.description,
        price: original.price,
        oldPrice: original.oldPrice,
        sku: original.sku ? `${original.sku}-COPY` : null,
        images: original.images,
        colors: original.colors,
        sizes: original.sizes,
        category: original.category,
        badge: original.badge,
        stockQty: original.stockQty,
        rating: 5.0,
        reviewCount: 0,
        isBestSeller: false,
        isPromotion: original.isPromotion,
        isNew: true,
        pinned: false,
        featured: false,
        inStock: original.inStock,
      },
    });

    return NextResponse.json({ success: true, id: copy.id });
  } catch (error) {
    console.error("Duplicate product error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
