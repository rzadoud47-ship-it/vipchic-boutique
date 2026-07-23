"use client";

import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { CategoriesSection } from "@/components/categories-section";
import { ProductsSection } from "@/components/products-section";
import { BestSellersSection } from "@/components/best-sellers-section";
import { AdvantagesSection } from "@/components/advantages-section";
import { ReviewsSection } from "@/components/reviews-section";
import { InstagramSection } from "@/components/instagram-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ProductDialog } from "@/components/product-dialog";
import { CartSheet } from "@/components/cart-sheet";
import { FavoritesSheet } from "@/components/favorites-sheet";
import { SearchDialog } from "@/components/search-dialog";
import { OrderFormDialog } from "@/components/order-form-dialog";
import { useReveal } from "@/hooks/use-reveal";

export default function Home() {
  useReveal();

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <div className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <ProductsSection />
        <BestSellersSection />
        <AdvantagesSection />
        <ReviewsSection />
        <InstagramSection />
        <ContactSection />
      </div>

      <SiteFooter />

      {/* Floating & interactive elements */}
      <WhatsAppButton />

      {/* Dialogs & sheets */}
      <ProductDialog />
      <CartSheet />
      <FavoritesSheet />
      <SearchDialog />
      <OrderFormDialog />
    </main>
  );
}
