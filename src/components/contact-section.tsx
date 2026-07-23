"use client";

import { motion } from "framer-motion";
import { MessageCircle, Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, WHATSAPP_LINK } from "@/lib/constants";

const CONTACTS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsappDisplay,
    href: WHATSAPP_LINK,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@vipchic.dz",
    href: CONTACT.instagram,
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "VIP Chic Algérie",
    href: CONTACT.facebook,
    color: "text-blue-700",
    bg: "bg-blue-50",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    color: "text-gold",
    bg: "bg-amber-50",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="bg-luxe-dark py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-gold uppercase backdrop-blur">
            Contact
          </span>
          <h2 className="font-serif text-4xl font-bold text-white sm:text-5xl">
            Restons en <span className="text-gold-gradient">contact</span>
          </h2>
          <p className="mt-4 text-white/70">
            Une question ? Notre équipe est à votre écoute sur tous vos canaux préférés.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACTS.map((c, idx) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur transition-all duration-500 hover:border-gold/40 hover:bg-white/10"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-full ${c.bg} transition-transform duration-500 group-hover:scale-110`}>
                  <Icon className={`h-6 w-6 ${c.color}`} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/50">{c.label}</p>
                  <p className="mt-1 font-serif text-base font-semibold text-white">{c.value}</p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Address & map note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur sm:flex-row sm:gap-6"
        >
          <div className="flex items-center gap-2 text-white/70">
            <MapPin className="h-5 w-5 text-gold" />
            <span className="text-sm">{CONTACT.address}</span>
          </div>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <div className="flex items-center gap-2 text-white/70">
            <Mail className="h-5 w-5 text-gold" />
            <a href={`mailto:${CONTACT.email}`} className="text-sm hover:text-gold transition-colors">
              {CONTACT.email}
            </a>
          </div>
        </motion.div>

        <div className="mt-10 text-center">
          <Button
            asChild
            className="btn-shine gap-2 rounded-full bg-emerald-600 px-8 py-6 text-sm font-semibold hover:bg-emerald-700"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Discuter sur WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
