// Liste des 58 wilayas d'Algérie
export const WILAYAS = [
  "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra",
  "Béchar", "Blida", "Bouira", "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret",
  "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Sétif", "Saïda", "Skikda",
  "Sidi Bel Abbès", "Annaba", "Guelma", "Constantine", "Médéa", "Mostaganem",
  "M'Sila", "Mascara", "Ouargla", "Oran", "El Bayadh", "Illizi",
  "Bordj Bou Arréridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt",
  "El Oued", "Khenchela", "Souk Ahras", "Tipaza", "Mila", "Aïn Defla",
  "Naâma", "Aïn Témouchent", "Ghardaïa", "Relizane", "Timimoun",
  "Bordj Badji Mokhtar", "Ouled Djellal", "Béni Abbès", "In Salah",
  "In Guezzam", "Touggourt", "Djanet", "El M'Ghair", "El Meniaa",
];

export const WILAYA_DELIVERY_FEES: Record<string, { bureau: number; domicile: number }> = {
  default: { bureau: 400, domicile: 600 },
  // Zones plus proches d'Alger — frais réduits
  Alger: { bureau: 300, domicile: 400 },
  Blida: { bureau: 350, domicile: 500 },
  Boumerdès: { bureau: 350, domicile: 500 },
  Tipaza: { bureau: 350, domicile: 500 },
};

export function getDeliveryFee(wilaya: string, mode: "bureau" | "domicile"): number {
  const entry = WILAYA_DELIVERY_FEES[wilaya] ?? WILAYA_DELIVERY_FEES.default;
  return entry[mode];
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-DZ", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price) + " DZD";
}

export const BADGES = {
  promotion: { label: "🔥 Promotion", className: "bg-red-600/95 text-white" },
  new: { label: "✨ Nouveau", className: "bg-emerald-700/95 text-white" },
  premium: { label: "💎 Collection Premium", className: "bg-gold-gradient text-black" },
  bestseller: { label: "🔥 Best Seller", className: "bg-black/95 text-gold" },
} as const;

export const CONTACT = {
  whatsapp: "213555123456",
  whatsappDisplay: "+213 555 123 456",
  instagram: "https://instagram.com/vipchic.dz",
  facebook: "https://facebook.com/vipchic.dz",
  phone: "+213 555 123 456",
  email: "contact@vipchic.dz",
  address: "Alger, Algérie",
};

export const WHATSAPP_LINK = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
  "Bonjour VIP Chic, je souhaite avoir des informations sur vos sacs."
)}`;
