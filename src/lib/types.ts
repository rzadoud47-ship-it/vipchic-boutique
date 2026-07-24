export interface ColorVariant {
  name: string;
  code: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  oldPrice?: number | null;
  currency: string;
  sku?: string | null;
  images: string[];
  colors: ColorVariant[];
  sizes: string[];
  category: string;
  badge?: string | null;
  inStock: boolean;
  stockQty: number;
  rating: number;
  reviewCount: number;
  isBestSeller: boolean;
  isPromotion: boolean;
  isNew: boolean;
  pinned: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  createdAt: string;
}

export interface Review {
  id: string;
  firstName: string;
  avatar?: string | null;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface OrderResult {
  success: boolean;
  orderNumber: string;
  totalPrice: number;
  deliveryFee: number;
  orderId: string;
}

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  fullName: string;
  phone: string;
  wilaya: string;
  address: string;
  productId: string;
  productName: string;
  color: string;
  size?: string | null;
  quantity: number;
  deliveryMode: string;
  unitPrice: number;
  deliveryFee: number;
  totalPrice: number;
  status: OrderStatus;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DeliveryFee {
  id: string;
  wilaya: string;
  code: number;
  domicile: number;
  bureau: number;
  updatedAt: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  shipped: "bg-purple-100 text-purple-700 border-purple-200",
  delivered: "bg-emerald-100 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};
