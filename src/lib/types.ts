export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  oldPrice?: number | null;
  currency: string;
  images: string[];
  colors: string[];
  category: string;
  badge?: string | null;
  inStock: boolean;
  stockQty: number;
  rating: number;
  reviewCount: number;
  isBestSeller: boolean;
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
