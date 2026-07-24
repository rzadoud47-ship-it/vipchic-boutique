import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getDeliveryFee } from "@/lib/constants";

export const dynamic = "force-dynamic";

// Load delivery fees into cache on first request
let cacheLoaded = false;
async function ensureDeliveryFeeCache() {
  if (cacheLoaded) return;
  try {
    const fees = await db.deliveryFee.findMany();
    const map: Record<string, { bureau: number; domicile: number }> = {};
    for (const f of fees) {
      map[f.wilaya] = { bureau: f.bureau, domicile: f.domicile };
    }
    const { setDeliveryFeeCache } = await import("@/lib/constants");
    setDeliveryFeeCache(map);
    cacheLoaded = true;
  } catch (e) {
    console.error("Failed to load delivery fee cache:", e);
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDeliveryFeeCache();

    const body = await req.json();
    const {
      fullName,
      phone,
      wilaya,
      address,
      productId,
      productName,
      color,
      size,
      quantity,
      deliveryMode,
      unitPrice,
      notes,
    } = body;

    // Validation
    if (!fullName || !phone || !wilaya || !address || !productId || !color || !quantity) {
      return NextResponse.json(
        { error: "Tous les champs obligatoires doivent être remplis." },
        { status: 400 }
      );
    }

    const qty = Number(quantity);
    if (!qty || qty < 1) {
      return NextResponse.json(
        { error: "La quantité doit être supérieure à 0." },
        { status: 400 }
      );
    }

    const mode = deliveryMode === "domicile" ? "domicile" : "bureau";
    const deliveryFee = getDeliveryFee(wilaya, mode);
    const total = Number(unitPrice) * qty + deliveryFee;

    // Generate order number
    const orderNumber = `VIP-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const order = await db.order.create({
      data: {
        orderNumber,
        fullName,
        phone,
        wilaya,
        address,
        productId,
        productName,
        color,
        size: size || null,
        quantity: qty,
        deliveryMode: mode,
        unitPrice: Number(unitPrice),
        deliveryFee,
        totalPrice: total,
        notes: notes || null,
      },
    });

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      totalPrice: total,
      deliveryFee,
      orderId: order.id,
    });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'enregistrement de votre commande." },
      { status: 500 }
    );
  }
}
