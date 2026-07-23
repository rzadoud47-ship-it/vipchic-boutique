"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => r.json())
      .then((d) => setReviews(d.reviews || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Auto-advance
  useEffect(() => {
    if (reviews.length <= 1) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(t);
  }, [reviews.length]);

  const next = () => setIndex((i) => (i + 1) % reviews.length);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  return (
    <section
      id="avis"
      className="relative overflow-hidden bg-secondary/40 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-gold/10 blur-[120px]" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <span className="gold-divider mb-4 text-xs tracking-[0.3em] uppercase">
            Témoignages
          </span>
          <h2 className="font-serif text-4xl font-bold sm:text-5xl">
            Elles ont adopté <span className="text-gold-gradient">VIP Chic</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            La satisfaction de nos clientes est notre plus belle récompense.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        ) : reviews.length === 0 ? null : (
          <div className="relative">
            <div className="relative min-h-[300px] overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-lg sm:p-12">
              <Quote className="absolute right-8 top-8 h-16 w-16 text-gold/10" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div className="mb-5 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-5 w-5",
                          i < reviews[index].rating
                            ? "fill-gold text-gold"
                            : "fill-muted text-muted"
                        )}
                      />
                    ))}
                  </div>

                  <p className="font-serif-display text-xl leading-relaxed text-foreground sm:text-2xl">
                    « {reviews[index].comment} »
                  </p>

                  <div className="mt-7 flex items-center gap-4">
                    <Avatar className="h-14 w-14 border-2 border-gold/40">
                      <AvatarImage src={reviews[index].avatar || undefined} />
                      <AvatarFallback className="bg-gold/10 font-serif text-lg font-semibold text-gold">
                        {reviews[index].firstName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-serif text-lg font-semibold">
                        {reviews[index].firstName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Cliente vérifiée
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  {reviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      aria-label={`Avis ${i + 1}`}
                      className={cn(
                        "h-2 rounded-full transition-all",
                        i === index ? "w-8 bg-gold" : "w-2 bg-border hover:bg-gold/50"
                      )}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prev}
                    className="rounded-full border-border hover:border-gold hover:text-gold"
                    aria-label="Précédent"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={next}
                    className="rounded-full border-border hover:border-gold hover:text-gold"
                    aria-label="Suivant"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
