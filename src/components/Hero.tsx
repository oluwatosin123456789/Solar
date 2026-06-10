"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Zap, ChevronRight, ChevronDown, TrendingUp, Clock } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-amber-50/50 via-white to-slate-50/30"
    >
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col items-center gap-12 px-6 pt-28 pb-20 lg:flex-row lg:gap-20 lg:px-10 lg:pt-0 lg:pb-0">
        {/* ---- Left: Text Content ---- */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-1 flex-col justify-center lg:max-w-[540px] xl:max-w-[580px]"
        >
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-600"
          >
            50+ Residential & Commercial Deployments
          </motion.p>

          {/* Headline — sized to never break awkwardly */}
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-black tracking-tight leading-[1.08]
                       text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[3.75rem] xl:text-[4.25rem]"
          >
            <span className="text-slate-900">Engineered Solar</span>
            <br />
            <span className="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">
              Infrastructure.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-base leading-relaxed text-slate-500 sm:text-lg"
          >
            Precision-engineered energy systems designed to stabilize operational costs and eliminate grid dependency.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-amber-600 hover:shadow-lg transition-all duration-200 sm:px-7 sm:py-4 sm:text-base"
            >
              <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
              Get Free Consultation
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-all duration-200 sm:px-7 sm:py-4 sm:text-base"
            >
              See Our Projects
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
          </motion.div>

          {/* Stat Mini-Cards */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-3 sm:gap-4"
          >
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white/80 p-3.5 shadow-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50">
                <TrendingUp className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Cost Reduction</p>
                <p className="text-xs text-slate-500">Optimized OPEX</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white/80 p-3.5 shadow-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50">
                <Clock className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">18-36 Months</p>
                <p className="text-xs text-slate-500">Calculated ROI</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ---- Right: Hero Image ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.9,
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="hidden lg:block flex-1 w-full max-w-[480px] xl:max-w-[520px]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/images/hero.png"
              alt="Solar panel installation on a modern Lagos home rooftop at golden hour"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Mobile hero image — shown only on mobile/tablet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="block lg:hidden w-full max-w-md mx-auto"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/hero.png"
              alt="Solar panel installation on a modern Lagos home rooftop"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6 text-slate-300" />
        </motion.div>
      </motion.div>
    </section>
  );
}
