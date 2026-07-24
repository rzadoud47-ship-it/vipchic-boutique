import { db } from "../src/lib/db";
import { WILAYAS } from "../src/lib/constants";

const categories = [
  { name: "Sacs à main", slug: "sacs-a-main", description: "Sacs à main élégants et raffinés", icon: "ShoppingBag" },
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
    sku: "VIP-AUG-001",
    images: JSON.stringify(["/images/product-1.jpg", "/images/product-6.jpg", "/images/product-3.jpg"]),
    colors: JSON.stringify([
      { name: "Noir", code: "#0a0a0a" },
      { name: "Beige", code: "#D2B48C" },
      { name: "Bordeaux", code: "#5C1A1B" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "sacs-a-main",
    badge: "promotion",
    isBestSeller: true,
    isPromotion: true,
    featured: true,
    pinned: true,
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
    sku: "VIP-BEL-002",
    images: JSON.stringify(["/images/product-2.jpg", "/images/product-8.jpg"]),
    colors: JSON.stringify([
      { name: "Beige", code: "#D2B48C" },
      { name: "Noir", code: "#0a0a0a" },
      { name: "Blanc", code: "#F8F8F2" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "sacs-a-main",
    badge: "premium",
    isBestSeller: true,
    featured: true,
    pinned: true,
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
    sku: "VIP-ONY-003",
    images: JSON.stringify(["/images/product-3.jpg"]),
    colors: JSON.stringify([
      { name: "Noir", code: "#0a0a0a" },
      { name: "Or", code: "#D4AF37" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "sacs-de-soiree",
    badge: "promotion",
    isPromotion: true,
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
    sku: "VIP-CAP-004",
    images: JSON.stringify(["/images/product-4.jpg"]),
    colors: JSON.stringify([
      { name: "Brun", code: "#6B4423" },
      { name: "Noir", code: "#0a0a0a" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "sacs-de-voyage",
    badge: "promotion",
    isPromotion: true,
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
    sku: "VIP-ROM-005",
    images: JSON.stringify(["/images/product-5.jpg"]),
    colors: JSON.stringify([
      { name: "Rouge", code: "#B91C1C" },
      { name: "Noir", code: "#0a0a0a" },
      { name: "Beige", code: "#D2B48C" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "sacs-bandouliere",
    badge: "new",
    isBestSeller: true,
    isNew: true,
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
    sku: "VIP-PER-006",
    images: JSON.stringify(["/images/product-6.jpg", "/images/product-1.jpg"]),
    colors: JSON.stringify([
      { name: "Blanc", code: "#F8F8F2" },
      { name: "Noir", code: "#0a0a0a" },
      { name: "Beige", code: "#D2B48C" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "sacs-a-main",
    badge: "new",
    isNew: true,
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
    sku: "VIP-WAL-007",
    images: JSON.stringify(["/images/product-7.jpg"]),
    colors: JSON.stringify([
      { name: "Noir", code: "#0a0a0a" },
      { name: "Beige", code: "#D2B48C" },
      { name: "Bordeaux", code: "#5C1A1B" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "portefeuilles",
    badge: "promotion",
    isBestSeller: true,
    isPromotion: true,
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
    sku: "VIP-STE-008",
    images: JSON.stringify(["/images/product-8.jpg", "/images/product-2.jpg"]),
    colors: JSON.stringify([
      { name: "Nude", code: "#E8C9B0" },
      { name: "Noir", code: "#0a0a0a" },
      { name: "Beige", code: "#D2B48C" },
    ]),
    sizes: JSON.stringify(["Unique"]),
    category: "sacs-a-main",
    badge: "premium",
    featured: true,
    pinned: true,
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

// Generate sample orders for dashboard charts
function generateSampleOrders() {
  const orders = [];
  const statuses = ["pending", "confirmed", "shipped", "delivered", "delivered", "delivered"];
  const names = ["Amina Benali", "Yasmine Cherif", "Lina Haddad", "Sara Mansouri", "Nour Belkacem", "Khadija Toumi", "Fatima Zahra", "Rania Saidi", "Meriem Brahimi", "Imene Kaci"];
  const wilayas = ["Alger", "Oran", "Constantine", "Blida", "Sétif", "Annaba", "Tizi Ouzou", "Béjaïa", "Tlemcen", "Batna"];
  const productNames = products.map((p) => p.name);
  const productPrices = products.map((p) => p.price);
  const colors = ["Noir", "Beige", "Rouge", "Blanc", "Nude"];

  const now = new Date();
  // Generate ~60 orders over the last 60 days
  for (let i = 0; i < 60; i++) {
    const daysAgo = Math.floor(Math.random() * 60);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

    const pIdx = Math.floor(Math.random() * products.length);
    const wilaya = wilayas[Math.floor(Math.random() * wilayas.length)];
    const mode = Math.random() > 0.4 ? "domicile" : "bureau";
    const fee = mode === "domicile" ? 600 : 400;
    const qty = Math.floor(Math.random() * 3) + 1;

    orders.push({
      orderNumber: `VIP-${date.getTime().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`,
      fullName: names[Math.floor(Math.random() * names.length)],
      phone: `0555${Math.floor(100000 + Math.random() * 900000)}`,
      wilaya,
      address: `${Math.floor(Math.random() * 100) + 1} Rue des Jardins, ${wilaya}`,
      productId: `seed-${pIdx}`,
      productName: productNames[pIdx],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: "Unique",
      quantity: qty,
      deliveryMode: mode,
      unitPrice: productPrices[pIdx],
      deliveryFee: fee,
      totalPrice: productPrices[pIdx] * qty + fee,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      notes: null,
      createdAt: date,
    });
  }
  return orders;
}

async function main() {
  console.log("🌱 Seeding database...");

  // Clean
  await db.order.deleteMany();
  await db.product.deleteMany();
  await db.category.deleteMany();
  await db.review.deleteMany();
  await db.subscriber.deleteMany();
  await db.deliveryFee.deleteMany();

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
  for (let i = 0; i < reviews.length; i++) {
    await db.review.create({
      data: {
        ...reviews[i],
        avatar: `/images/avatar-${(i % 4) + 1}.jpg`,
      },
    });
  }
  console.log(`✅ ${reviews.length} reviews created`);

  // Delivery fees for all 58 wilayas
  for (let i = 0; i < WILAYAS.length; i++) {
    const name = WILAYAS[i];
    const code = i + 1;
    // Base fees with some variation by zone
    let domicile = 600;
    let bureau = 400;
    if (["Alger"].includes(name)) { domicile = 400; bureau = 300; }
    else if (["Blida", "Boumerdès", "Tipaza"].includes(name)) { domicile = 500; bureau = 350; }
    else if (["Oran", "Constantine", "Annaba", "Sétif"].includes(name)) { domicile = 700; bureau = 450; }
    else if (code > 48) { domicile = 900; bureau = 600; } // Sud lointain
    await db.deliveryFee.create({ data: { wilaya: name, code, domicile, bureau } });
  }
  console.log(`✅ ${WILAYAS.length} delivery fees created`);

  // Sample orders
  const sampleOrders = generateSampleOrders();
  for (const o of sampleOrders) {
    await db.order.create({ data: o });
  }
  console.log(`✅ ${sampleOrders.length} sample orders created`);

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
