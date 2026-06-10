"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToNext = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = container.querySelector<HTMLElement>(
      "[data-testimonial-card]"
    )?.offsetWidth;
    if (!cardWidth) return;

    const gap = 20; // mr-5 = 1.25rem = 20px
    const scrollAmount = cardWidth + gap;
    const maxScroll = container.scrollWidth - container.clientWidth;

    if (container.scrollLeft >= maxScroll - 10) {
      container.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(scrollToNext, 5000);
    return () => clearInterval(interval);
  }, [isPaused, scrollToNext]);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center">
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Client References
          </motion.h2>
        </div>

        {/* Horizontal scroll carousel */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            data-testimonial-scroll
            className="flex overflow-x-auto snap-x snap-mandatory pb-4"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <style>{`
              [data-testimonial-scroll]::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                data-testimonial-card
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="min-w-[320px] sm:min-w-[380px] snap-center shrink-0 rounded-2xl border border-slate-100 bg-white p-6 mr-5 relative"
              >
                {/* Decorative quote mark */}
                <span
                  className="text-6xl text-amber-200 font-serif leading-none select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                {/* Quote text */}
                <p className="text-slate-600 text-sm leading-relaxed mt-2 italic">
                  {testimonial.quote}
                </p>

                {/* Bottom: avatar + info + stars */}
                <div className="flex items-center gap-3 mt-5">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 font-semibold text-sm flex items-center justify-center shrink-0">
                    {testimonial.initials}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {testimonial.title} · {testimonial.location}
                    </p>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-0.5 shrink-0">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
