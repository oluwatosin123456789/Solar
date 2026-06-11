"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>("[data-testimonial-card]");
    const card = cards[index];
    if (!card) return;
    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const scrollLeft = container.scrollLeft + (cardRect.left - containerRect.left);
    container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const scrollToNext = useCallback(() => {
    const next = (activeIndexRef.current + 1) % TESTIMONIALS.length;
    scrollToIndex(next);
  }, [scrollToIndex]);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    const cardEl = container.querySelector<HTMLElement>("[data-testimonial-card]");
    if (!cardEl) return;
    const gap = 20;
    const raw = Math.round(container.scrollLeft / (cardEl.offsetWidth + gap));
    const index = Math.min(Math.max(raw, 0), TESTIMONIALS.length - 1);
    if (index !== activeIndexRef.current) {
      activeIndexRef.current = index;
      setActiveIndex(index);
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

        {/* Carousel */}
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
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onScroll={handleScroll}
            data-testimonial-scroll
            className="flex overflow-x-auto snap-x snap-mandatory pb-4"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <style>{`[data-testimonial-scroll]::-webkit-scrollbar{display:none}`}</style>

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
                <span
                  className="text-6xl text-amber-200 font-serif leading-none select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                <p className="text-slate-600 text-sm leading-relaxed mt-2 italic">
                  {testimonial.quote}
                </p>

                <div className="flex items-center gap-3 mt-5">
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
                  <div className="flex gap-0.5 shrink-0">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dot navigation */}
          <div
            className="mt-5 flex justify-center gap-2"
            role="tablist"
            aria-label="Testimonial navigation"
          >
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => scrollToIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-6 bg-amber-500"
                    : "w-2 bg-slate-200 hover:bg-slate-300"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
