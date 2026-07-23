import { db } from "../src/lib/db";

const categories = [
  { name: "Sacs à main", slug: "sacs-a-main", description: "Sacs à main élégants et raffinés", icon: "Handbag" },
  { name: "Sacs bandoulière", slug: "sacs-bandouliere", description: "Sacs bandoulière pratiques et chic", icon: "Briefcase" },
  { name: "Sacs de soirée", slug: "sacs-de-soiree", description: "Sacs de soirée pour vos sorties", icon: "Sparkles" },
  { name: "Sacs de voyage", slug: "sacs-de-voyage", description: "Sacs de voyage luxueux", icon: "Luggage" },
  { name: "Portefeuilles", slug: "portefeuilles", description: "Portefeuilles en cuir premium", icon: "Wallet" },
  { name: "Nouveautés", slug: "nouveautes", description: "Les dernières arrivées", icon: "Star" },
  { name: "Promotions", slug: "promotions", description: "Offres spéciales", icon: "Tag" },
];

const products = [
  {
    name: "Sac Augusta Noir",
    slug: "sac-augusta-noir",
    description:
      "Le sac Augusta incarne l'élégance intemporelle. Confectionné en cuir quilté noir avec une chaîne dorée raffinée, il sublime toutes vos tenues. Un incontournable de la maroquinerie de luxe.",
    price: 12500,
    oldPrice: 16500,
    images: JSON.stringify(["/images/product-1.jpg", "/images/product-6.jpg", "/images/product-3.jpg"]),
    colors: JSON.stringify(["Noir", "Beige", "Bordeaux"]),
    category: "sacs-a-main",
    badge: "promotion",
    isBestSeller: true,
    featured: true,
    rating: 4.9,
    reviewCount: 128,
    stockQty: 8,
  },
  {
    name: "Sac Bellini Beige",
    slug: "sac-bellini-beige",
    description:
      "Le sac Bellini séduit par son design minimaliste et son cuir beige d'exception. Spacieux et raffiné, il accompagne vos journées avec une élégance discrète et sophistiquée.",
    price: 14200,
    images: JSON.stringify(["/images/product-2.jpg", "/images/product-8.jpg"]),
    colors: JSON.stringify(["Beige", "Noir", "Blanc"]),
    category: "sacs-a-main",
    badge: "premium",
    isBestSeller: true,
    featured: true,
    rating: 5.0,
    reviewCount: 94,
    stockQty: 5,
  },
  {
    name: "Pochette Soirée Onyx",
    slug: "pochette-soiree-onyx",
    description:
      "La pochette Onyx est l'accessoire parfait pour vos soirées. Son design épuré noir orné d'un fermoir doré ajoute une touche de glamour à chacune de vos sorties.",
    price: 8900,
    oldPrice: 11500,
    images: JSON.stringify(["/images/product-3.jpg"]),
    colors: JSON.stringify(["Noir", "Or"]),
    category: "sacs-de-soiree",
    badge: "promotion",
    isBestSeller: false,
    featured: true,
    rating: 4.8,
    reviewCount: 67,
    stockQty: 12,
  },
  {
    name: "Sac de Voyage Capri",
    slug: "sac-de-voyage-capri",
    description:
      "Le sac de voyage Capri allie fonctionnalité et luxe. En cuir brun pleine fleur, il offre un espace généreux pour vos escapades avec un style résolument premium.",
    price: 18900,
    oldPrice: 22500,
    images: JSON.stringify(["/images/product-4.jpg"]),
    colors: JSON.stringify(["Brun", "Noir"]),
    category: "sacs-de-voyage",
    badge: "promotion",
    isBestSeller: false,
    featured: true,
    rating: 4.9,
    reviewCount: 41,
    stockQty: 4,
  },
  {
    name: "Sac Bandoulière Roma",
    slug: "sac-bandouliere-roma",
    description:
      "Le sac Roma rouge passion en cuir grainé avec hardware doré. Compact et élégant, il se porte en bandoulière pour un look chic au quotidien.",
    price: 9800,
    images: JSON.stringify(["/images/product-5.jpg"]),
    colors: JSON.stringify(["Rouge", "Noir", "Beige"]),
    category: "sacs-bandouliere",
    badge: "new",
    isBestSeller: true,
    featured: true,
    rating: 4.7,
    reviewCount: 53,
    stockQty: 10,
  },
  {
    name: "Mini Sac Perla",
    slug: "mini-sac-perla",
    description:
      "Le mini sac Perla en cuir quilté blanc avec chaîne dorée. Une pièce délicate et raffinée qui apporte une touche de luminosité à toutes vos tenues.",
    price: 11200,
    images: JSON.stringify(["/images/product-6.jpg", "/images/product-1.jpg"]),
    colors: JSON.stringify(["Blanc", "Noir", "Beige"]),
    category: "sacs-a-main",
    badge: "new",
    isBestSeller: false,
    featured: true,
    rating: 4.8,
    reviewCount: 36,
    stockQty: 7,
  },
  {
    name: "Portefeuille Noir Classic",
    slug: "portefeuille-noir-classic",
    description:
      "Le portefeuille Classic en cuir noir premium. Élégant et fonctionnel avec ses multiples compartiments, il range vos cartes et billets avec raffinement.",
    price: 4500,
    oldPrice: 6200,
    images: JSON.stringify(["/images/product-7.jpg"]),
    colors: JSON.stringify(["Noir", "Beige", "Bordeaux"]),
    category: "portefeuilles",
    badge: "promotion",
    isBestSeller: true,
    featured: false,
    rating: 4.9,
    reviewCount: 112,
    stockQty: 20,
  },
  {
    name: "Sac Stella Nude",
    slug: "sac-stella-nude",
    description:
      "Le sac Stella nude rosé structuré avec détails dorés. Une pièce sophistiquée qui apporte douceur et élégance à votre garde-robe. La couleur nude, intemporelle et féminine.",
    price: 13500,
    images: JSON.stringify(["/images/product-8.jpg", "/images/product-2.jpg"]),
    colors: JSON.stringify(["Nude", "Noir", "Beige"]),
    category: "sacs-a-main",
    badge: "premium",
    isBestSeller: false,
    featured: true,
    rating: 5.0,
    reviewCount: 78,
    stockQty: 6,
  },
];

const reviews = [
  {
    firstName: "Amina",
    rating: 5,
    comment:
      "Qualité exceptionnelle ! Le sac est encore plus beau en vrai. La livraison était rapide et le paiement à la livraison très pratique. Je recommande vivement VIP Chic.",
  },
  {
    firstName: "Yasmine",
    rating: 5,
    comment:
      "Un sac absolument magnifique, le cuir est de très bonne qualité et les finitions dorées sont sublimes. Service client au top, je suis conquise !",
  },
  {
    firstName: "Lina",
    rating: 5,
    comment:
      "J'ai commandé deux sacs et je suis bluffée par la qualité. Emballage soigné, livraison en 2 jours. VIP Chic est devenu ma boutique préférée.",
  },
  {
    firstName: "Sara",
    rating: 4,
    comment:
      "Très belle pochette pour mes soirées. Élégante et raffinée. Le fermoir doré donne un côté vraiment luxueux. Je commanderai à nouveau.",
  },
  {
    firstName: "Nour",
    rating: 5,
    comment:
      "Enfin une boutique de sacs de qualité en Algérie ! Les prix sont corrects pour le niveau de finition. Paiement à la livraison, c'est rassurant.",
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Clean
  await db.order.deleteMany();
  await db.product.deleteMany();
  await db.category.deleteMany();
  await db.review.deleteMany();
  await db.subscriber.deleteMany();

  // Categories
  for (const c of categories) {
    await db.category.create({ data: c });
  }
  console.log(`✅ ${categories.length} categories created`);

  // Products
  for (const p of products) {
    await db.product.create({ data: p });
  }
  console.log(`✅ ${products.length} products created`);

  // Reviews
  const avatarIdx = 0;
  for (let i = 0; i < reviews.length; i++) {
    await db.review.create({
      data: {
        ...reviews[i],
        avatar: `/images/avatar-${(i % 4) + 1}.jpg`,
      },
    });
  }
  console.log(`✅ ${reviews.length} reviews created`);

  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
