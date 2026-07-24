"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import type { ColorVariant } from "@/components/admin/product-form";
import { Loader2 } from "lucide-react";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<null | {
    id: string;
    name: string;
    description: string;
    category: string;
    price: number;
    oldPrice?: number | null;
    stockQty: number;
    sku?: string | null;
    images: string[];
    colors: ColorVariant[];
    sizes: string[];
    badge?: string | null;
    isBestSeller: boolean;
    isPromotion: boolean;
    isNew: boolean;
    pinned: boolean;
    inStock: boolean;
  }>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/products/${params.id}`)
      .then((r) => r.json())
      .then((d) => setProduct(d))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!product) {
    return <div className="py-20 text-center text-gray-400">Produit introuvable</div>;
  }

  return <ProductForm initial={product} />;
}
