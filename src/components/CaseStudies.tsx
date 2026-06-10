"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { CASE_STUDIES } from "@/lib/constants";

export default function CaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const study = CASE_STUDIES[currentIndex];
  const total = CASE_STUDIES.length;

  const goTo = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const goNext = () => {
    if (currentIndex < total - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  const padIndex = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section id="projects" className="section-padding bg-white">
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
            Project Portfolio
          </motion.h2>
          <motion.p
            className="section-subheading mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Documented performance across diverse facility types.
          </motion.p>
        </div>

        {/* Slide counter */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          <p className="text-sm font-medium text-slate-400">
            <span className="text-slate-900 font-bold">{padIndex(currentIndex)}</span>
            {" / "}
            {padIndex(total - 1)}
          </p>
        </motion.div>

        {/* Main content */}
        <div className="mt-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-slate-200 shadow-sm"
            >
              {/* LEFT — Info panel */}
              <div className="bg-slate-50 p-8 lg:p-10 flex flex-col justify-center">
                {/* Tags */}
                <div className="flex gap-2 flex-wrap">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-amber-50 text-amber-700 text-xs font-medium px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mt-4">
                  {study.title}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-1.5 mt-2">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-400">{study.location}</span>
                </div>

                {/* Before / After */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {/* Before */}
                  <div className="rounded-xl bg-red-50 border border-red-100 p-4">
                    <span className="text-xs font-semibold uppercase text-red-400 tracking-wide">
                      Before
                    </span>
                    <div className="mt-3 space-y-2">
                      <div>
                        <p className="text-[11px] uppercase text-red-300 font-medium">Electricity</p>
                        <p className="text-sm font-semibold text-slate-700">{study.before.electricityCost}</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase text-red-300 font-medium">Fuel</p>
                        <p className="text-sm font-semibold text-slate-700">{study.before.fuelCost}</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase text-red-300 font-medium">Uptime</p>
                        <p className="text-sm font-semibold text-slate-700">{study.before.uptimePercent}%</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase text-red-300 font-medium">Challenge</p>
                        <p className="text-sm font-semibold text-red-500">{study.before.painPoint}</p>
                      </div>
                    </div>
                  </div>

                  {/* After */}
                  <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                    <span className="text-xs font-semibold uppercase text-emerald-500 tracking-wide">
                      After
                    </span>
                    <div className="mt-3 space-y-2">
                      <div>
                        <p className="text-[11px] uppercase text-emerald-400 font-medium">Electricity</p>
                        <p className="text-sm font-semibold text-slate-700">{study.after.electricityCost}</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase text-emerald-400 font-medium">Fuel</p>
                        <p className="text-sm font-semibold text-slate-700">{study.after.fuelCost}</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase text-emerald-400 font-medium">Uptime</p>
                        <p className="text-sm font-semibold text-slate-700">{study.after.uptimePercent}%</p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase text-emerald-400 font-medium">Outcome</p>
                        <p className="text-sm font-semibold text-emerald-600">{study.after.highlight}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* System info */}
                <p className="text-sm text-slate-500 mt-4">
                  System: {study.system}
                </p>

                <div className="mt-2">
                  <span className="inline-flex rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-sm font-medium">
                    Calculated ROI: {study.paybackMonths} Months
                  </span>
                </div>

                {/* Customer quote */}
                <div className="mt-4 flex gap-2">
                  <Quote className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="italic text-slate-500 text-sm leading-relaxed">
                      {study.quote}
                    </p>
                    <p className="text-sm font-semibold text-slate-700 mt-2">
                      {study.customerName}
                    </p>
                    <p className="text-xs text-slate-400">{study.customerTitle}</p>
                  </div>
                </div>
              </div>

              {/* RIGHT — Image */}
              <div className="hidden sm:block relative min-h-[400px]">
                <Image
                  src={study.image}
                  alt={`${study.title} — solar installation in ${study.location}, Lagos`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-center gap-4">
          {/* Prev */}
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            aria-label="Previous project"
            className="rounded-full w-10 h-10 border border-slate-200 flex items-center justify-center transition-colors hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-4 w-4 text-slate-600" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {CASE_STUDIES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to project ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "bg-amber-500 scale-110"
                    : "bg-slate-200 hover:bg-slate-300"
                }`}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={goNext}
            disabled={currentIndex === total - 1}
            aria-label="Next project"
            className="rounded-full w-10 h-10 border border-slate-200 flex items-center justify-center transition-colors hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowRight className="h-4 w-4 text-slate-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
