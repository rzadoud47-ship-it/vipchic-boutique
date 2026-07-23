"use client";

import { useState } from "react";
import { Instagram, Facebook, MessageCircle, Mail, Send, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { CONTACT, WHATSAPP_LINK } from "@/lib/constants";

const FOOTER_LINKS = {
  Informations: [
    { label: "À propos de VIP Chic", href: "#accueil" },
    { label: "Nos catégories", href: "#categories" },
    { label: "La collection", href: "#collection" },
    { label: "Best Sellers", href: "#best-sellers" },
  ],
  Livraison: [
    { label: "Modes de livraison", href: "#" },
    { label: "Délais & zones (58 wilayas)", href: "#" },
    { label: "Suivi de commande", href: "#" },
    { label: "Frais de livraison", href: "#" },
  ],
  Paiement: [
    { label: "Paiement à la livraison", href: "#" },
    { label: "Modes de paiement acceptés", href: "#" },
    { label: "Politique de remboursement", href: "#" },
  ],
  Conditions: [
    { label: "Conditions générales de vente", href: "#" },
    { label: "Politique de confidentialité", href: "#" },
    { label: "Mentions légales", href: "#" },
  ],
};

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast({
        title: "Email invalide",
        description: "Veuillez saisir une adresse email valide.",
        variant: "destructive",
      });
      return;
    }
    setSubscribing(true);
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
        toast({
          title: "Inscription confirmée ✨",
          description: "Merci ! Vous recevrez nos nouveautés et offres exclusives.",
        });
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Réessayez plus tard.",
        variant: "destructive",
      });
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="bg-black text-white">
      {/* Newsletter band */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h3 className="font-serif text-2xl font-bold sm:text-3xl">
              Rejoignez le cercle <span className="text-gold-gradient">VIP Chic</span>
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Newsletter exclusive : nouveautés en avant-première, offres privées et conseils style.
            </p>
          </div>
          <form onSubmit={onSubscribe} className="flex w-full max-w-md gap-2 md:ml-auto">
            <Input
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-full border-white/20 bg-white/5 text-white placeholder:text-white/40"
              disabled={subscribed}
            />
            <Button
              type="submit"
              disabled={subscribing || subscribed}
              className="btn-shine shrink-0 gap-2 rounded-full bg-gold-gradient px-6 font-semibold text-black hover:opacity-90"
            >
              {subscribed ? (
                <>
                  <Check className="h-4 w-4" /> Inscrit
                </>
              ) : subscribing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  S'inscrire <Send className="h-3.5 w-3.5" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2">
            <p className="font-serif text-3xl font-bold">
              <span className="text-gold-gradient">VIP</span>{" "}
              <span className="font-light">Chic</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
              L'élégance à chaque détail. Maroquinerie de luxe livrée partout en Algérie avec paiement à la livraison.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:text-gold"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-emerald-400 hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold">
                {title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} VIP Chic. Tous droits réservés.
          </p>
          <p className="text-xs text-white/50">
            Conçu avec passion en Algérie ·{" "}
            <span className="text-gold">Paiement à la livraison</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
