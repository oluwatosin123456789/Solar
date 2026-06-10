"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING_TIERS, getWhatsAppUrl } from "@/lib/constants";

const INCLUDED_FEATURES = [
  "Free site survey & energy audit",
  "Professional installation",
  "System commissioning & testing",
  "Usage training",
  "Smart monitoring",
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-slate-50/50">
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
            Implementation Architecture Pricing
          </motion.h2>
          <motion.p
            className="section-subheading mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Transparent costing models mapped to technical system capacities.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {PRICING_TIERS.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`relative rounded-2xl bg-white p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                tier.isPopular
                  ? "border-2 border-amber-400 scale-[1.02] overflow-hidden"
                  : "border border-slate-200"
              }`}
            >
              {/* Popular badge */}
              {tier.isPopular && (
                <>
                  <span className="absolute -top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full z-10 whitespace-nowrap">
                    MOST POPULAR
                  </span>
                  {/* Shine animation */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    aria-hidden="true"
                  >
                    <div
                      className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      style={{
                        animation: "shine 3s ease-in-out infinite",
                      }}
                    />
                  </div>
                </>
              )}

              {/* Name */}
              <h3 className="text-lg font-bold text-slate-900">{tier.name}</h3>

              {/* Price */}
              <p className="text-2xl font-black text-slate-900 mt-2">
                {tier.priceRange}
              </p>

              {/* System */}
              <p className="text-sm text-slate-500 mt-1">{tier.system}</p>

              {/* Divider */}
              <div className="border-t border-slate-100 my-4" />

              {/* Details */}
              <div className="space-y-2.5">
                <DetailRow label="Best for" value={tier.bestFor} />
                <DetailRow label="Powers" value={tier.powers} />
                <DetailRow label="Backup" value={tier.backup} />
                <DetailRow label="Warranty" value={tier.warranty} />
                <DetailRow label="Monitor" value={tier.monitoring} />
              </div>

              {/* CTA */}
              <a
                href={getWhatsAppUrl(tier.ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center mt-5 rounded-xl py-2.5 text-sm font-semibold transition-colors ${
                  tier.isPopular
                    ? "bg-amber-500 text-white hover:bg-amber-600"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Included features */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-sm font-medium text-slate-600 mb-3">
            Standard Deployment Provisions:
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {INCLUDED_FEATURES.map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-1.5 text-sm text-slate-500"
              >
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                {feature}
              </span>
            ))}
          </div>

          {/* Payment note */}
          <p className="text-sm text-slate-400 mt-3">
            Structured payment terms available: 60% initial disbursement, 40% post-commissioning.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-xs uppercase font-medium text-slate-400 w-20 shrink-0 pt-0.5">
        {label}
      </span>
      <span className="text-sm text-slate-700">{value}</span>
    </div>
  );
}
