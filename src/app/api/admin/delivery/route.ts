import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const fees = await db.deliveryFee.findMany({ orderBy: { code: "asc" } });
    return NextResponse.json({ fees });
  } catch (error) {
    console.error("GET delivery fees error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { fees } = body as { fees: { wilaya: string; domicile: number; bureau: number }[] };

    if (!Array.isArray(fees)) {
      return NextResponse.json({ error: "Format invalide" }, { status: 400 });
    }

    // Update each fee
    await Promise.all(
      fees.map((f) =>
        db.deliveryFee.update({
          where: { wilaya: f.wilaya },
          data: {
            domicile: Number(f.domicile),
            bureau: Number(f.bureau),
          },
        })
      )
    );

    // Invalidate cache
    const { setDeliveryFeeCache } = await import("@/lib/constants");
    const allFees = await db.deliveryFee.findMany();
    const map: Record<string, { bureau: number; domicile: number }> = {};
    for (const f of allFees) {
      map[f.wilaya] = { bureau: f.bureau, domicile: f.domicile };
    }
    setDeliveryFeeCache(map);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT delivery fees error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
