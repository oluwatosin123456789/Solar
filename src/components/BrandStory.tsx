"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Wrench, Banknote, ShieldCheck, PhoneCall, MapPin, Zap } from "lucide-react";
import { BRAND_STORY, DIFFERENTIATORS } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Wrench,
  Banknote,
  ShieldCheck,
  PhoneCall,
  MapPin,
  Zap,
};

export default function BrandStory() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        {/* Row 1 — Origin (text left, image right) */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600">
              Corporate Overview
            </span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {BRAND_STORY.origin.title}
            </h2>
            {BRAND_STORY.origin.paragraphs.map((paragraph, i) => (
              <p key={i} className="mt-4 leading-relaxed text-slate-500">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src={BRAND_STORY.origin.image}
              alt="Uwana Energy team at work on a Lagos solar installation"
              width={800}
              height={400}
              className="h-[400px] w-full object-cover"
            />
          </motion.div>
        </div>

        {/* Row 2 — Promise (image left, text right) */}
        <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl shadow-lg lg:order-none"
          >
            <Image
              src={BRAND_STORY.promise.image}
              alt="Premium solar panels installed on a Lagos rooftop"
              width={800}
              height={400}
              className="h-[400px] w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600">
              Engineering Philosophy
            </span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {BRAND_STORY.promise.title}
            </h2>
            {BRAND_STORY.promise.paragraphs.map((paragraph, i) => (
              <p key={i} className="mt-4 leading-relaxed text-slate-500">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Row 3 — Differentiators */}
        <div className="mt-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center text-2xl font-bold text-slate-900"
          >
            Operational Advantages
          </motion.h3>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-xl border border-slate-100 bg-white p-5 transition hover:shadow-md"
                >
                  {Icon && <Icon className="h-8 w-8 text-amber-500" />}
                  <h4 className="mt-3 text-base font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
