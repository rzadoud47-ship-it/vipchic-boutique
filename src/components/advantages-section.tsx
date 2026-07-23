"use client";

import { motion } from "framer-motion";
import { Truck, CreditCard, Star, ShieldCheck } from "lucide-react";

const ADVANTAGES = [
  {
    icon: Truck,
    title: "Livraison rapide",
    description:
      "Vos commandes livrées en 2 à 5 jours partout dans les 58 wilayas d'Algérie.",
  },
  {
    icon: CreditCard,
    title: "Paiement à la livraison",
    description:
      "Payez en toute sérénité à la réception de votre commande. Aucun paiement en ligne requis.",
  },
  {
    icon: Star,
    title: "Qualité Premium",
    description:
      "Des matériaux d'exception et des finitions soignées pour des sacs qui durent dans le temps.",
  },
  {
    icon: ShieldCheck,
    title: "Commande sécurisée",
    description:
      "Vos informations sont protégées. Un service client à votre écoute pour chaque commande.",
  },
];

export function AdvantagesSection() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <span className="gold-divider mb-4 text-xs tracking-[0.3em] uppercase">
            Pourquoi nous choisir
          </span>
          <h2 className="font-serif text-4xl font-bold sm:text-5xl">
            L'excellence <span className="text-gold-gradient">VIP Chic</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 text-center transition-all duration-500 hover:border-gold/40 hover:shadow-xl"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent transition-all duration-500 group-hover:scale-110 group-hover:border-gold">
                  <Icon className="h-7 w-7 text-gold" />
                </div>
                <h3 className="font-serif text-lg font-semibold">{adv.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {adv.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
