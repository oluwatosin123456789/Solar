"use client";

import { motion } from "framer-motion";
import { Zap, CheckCircle2 } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

const checkpoints = [
  "Eliminate grid dependency",
  "Uninterrupted power availability",
  "25-year component warranty",
];

export default function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden bg-[#0F172A]">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.15),transparent_50%)]" />

      <div className="container-custom relative z-10 mx-auto max-w-3xl text-center">
        {/* Floating icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="inline-flex"
        >
          <Zap className="h-8 w-8 text-amber-400" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-6 text-4xl font-black text-white sm:text-5xl"
        >
          Optimize Your Energy Infrastructure.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-lg text-slate-300"
        >
          Reliable solar engineering for modern facilities.
        </motion.p>

        {/* Checkpoints */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          {checkpoints.map((text) => (
            <div key={text} className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-400" />
              <span className="text-sm text-slate-200">{text}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={getWhatsAppUrl(
              "Hello. I would like to schedule a technical assessment."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-amber-500 px-8 py-4 font-semibold text-white transition hover:bg-amber-400"
          >
            Schedule Technical Assessment
          </a>
          <a
            href="tel:09068550767"
            className="inline-block rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
          >
            Call 09068550767
          </a>
        </motion.div>

        {/* Disclaimer */}
        <p className="mt-6 text-xs text-slate-500">
          Initiate a preliminary consultation with our engineering team.
        </p>
      </div>
    </section>
  );
}
