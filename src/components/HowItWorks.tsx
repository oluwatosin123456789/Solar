"use client";

import { motion } from "framer-motion";
import { Phone, PenTool, Hammer, Sun } from "lucide-react";
import { PROCESS_STEPS, getWhatsAppUrl } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Phone,
  PenTool,
  Hammer,
  Sun,
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container-custom">
        <motion.h2
          className="section-heading text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Implementation Methodology
        </motion.h2>
        <motion.p
          className="section-subheading text-center mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          A structured, engineering-led approach to system deployment.
        </motion.p>

        {/* ───────── Desktop Layout ───────── */}
        <div className="hidden sm:grid grid-cols-4 gap-6 mt-16 relative">
          {/* Connecting dashed line — sits behind the numbered circles */}
          <div
            className="absolute top-7 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-amber-200"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, i) => {
            const Icon = iconMap[step.icon];
            return (
              <motion.div
                key={step.step}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                {/* Numbered Circle */}
                <div className="w-14 h-14 rounded-full bg-amber-500 text-white font-bold text-lg flex items-center justify-center mx-auto relative z-10">
                  {step.step}
                </div>

                {/* Icon */}
                <Icon className="h-6 w-6 text-amber-500 mx-auto mt-4" />

                {/* Title */}
                <h3 className="text-lg font-semibold text-slate-900 mt-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ───────── Mobile Layout ───────── */}
        <div className="grid sm:hidden gap-6 mt-12">
          {PROCESS_STEPS.map((step, i) => {
            const Icon = iconMap[step.icon];
            const isLast = i === PROCESS_STEPS.length - 1;

            return (
              <motion.div
                key={step.step}
                className="flex gap-4 items-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                {/* Left: number + vertical line */}
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-white font-bold text-sm flex items-center justify-center">
                    {step.step}
                  </div>
                  {!isLast && (
                    <div className="w-px flex-1 min-h-[40px] border-l-2 border-dashed border-amber-200 mt-2" />
                  )}
                </div>

                {/* Right: content */}
                <div className="pb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-amber-500" />
                    <h3 className="text-base font-semibold text-slate-900">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-amber-500 text-white px-8 py-4 font-semibold text-base shadow-md hover:bg-amber-600 hover:shadow-lg transition-all duration-300"
          >
            Initiate Project Assessment
          </a>
        </motion.div>
      </div>
    </section>
  );
}
