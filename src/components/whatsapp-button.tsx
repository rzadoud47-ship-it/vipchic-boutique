"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

export function WhatsAppButton() {
  const [show, setShow] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto show tooltip after delay
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setTooltip(true), 1500);
    const t2 = setTimeout(() => setTooltip(false), 7000);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3"
        >
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="relative hidden items-center gap-2 rounded-full bg-white px-4 py-3 shadow-xl sm:flex"
              >
                <button
                  onClick={() => setTooltip(false)}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-white"
                  aria-label="Fermer"
                >
                  <X className="h-3 w-3" />
                </button>
                <p className="text-sm font-medium text-black">
                  Besoin d'aide ?{" "}
                  <span className="text-emerald-600">Écrivez-nous !</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter sur WhatsApp"
            className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_8px_30px_rgba(16,185,129,0.4)] transition-transform hover:scale-110"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-30" />
            <MessageCircle className="relative h-7 w-7" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
