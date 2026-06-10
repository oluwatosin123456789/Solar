"use client";

import { motion } from "framer-motion";
import { Zap, Clock, TrendingUp, CheckCircle2 } from "lucide-react";
import { useCounter } from "@/hooks/useCounter";
import { TRUST_POINTS, COMPANY } from "@/lib/constants";

const stats = [
  {
    icon: Zap,
    target: COMPANY.installationsCompleted,
    suffix: "+",
    label: "Systems Installed",
  },
  {
    icon: Clock,
    target: COMPANY.yearsInBusiness,
    suffix: "+",
    label: "Years Experience",
  },
  {
    icon: TrendingUp,
    target: COMPANY.uptimePercent,
    suffix: "%",
    label: "System Uptime",
  },
];

function StatCard({
  icon: Icon,
  target,
  suffix,
  label,
  index,
}: {
  icon: React.ElementType;
  target: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const count = useCounter(target, 2000);

  return (
    <motion.div
      className="card-elevated p-6 text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Icon className="h-8 w-8 text-amber-500 mx-auto mb-4" />
      <p className="text-4xl font-black text-slate-900">
        {count}
        {suffix}
      </p>
      <p className="text-sm text-slate-500 mt-2">{label}</p>
    </motion.div>
  );
}

export default function TrustSignals() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Heading */}
        <motion.h2
          className="section-heading text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Proven Engineering Standards
        </motion.h2>
        <motion.p
          className="section-subheading text-center mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Demonstrated reliability and performance across all deployments.
        </motion.p>

        {/* Stat Cards */}
        <div className="grid gap-6 md:grid-cols-3 mt-12">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </div>

        {/* Trust Points */}
        <div className="mt-12 grid gap-x-8 gap-y-3 sm:grid-cols-2 max-w-3xl mx-auto">
          {TRUST_POINTS.map((point, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 * i }}
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
              <span className="text-sm text-slate-600">{point}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
