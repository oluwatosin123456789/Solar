"use client";

import { motion } from "framer-motion";
import { Flame, Clock, TrendingDown, ArrowDown } from "lucide-react";
import { PAIN_POINTS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Flame,
  Clock,
  TrendingDown,
};

export default function ProblemSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-orange-50/50 to-white">
      <div className="container-custom">
        {/* Heading */}
        <motion.h2
          className="section-heading text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          The Cost of Grid Instability
        </motion.h2>
        <motion.p
          className="section-subheading text-center mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Relying on traditional backup generation incurs significant ongoing operational expenses.
        </motion.p>

        {/* Pain Cards */}
        <div className="grid gap-6 md:grid-cols-3 mt-12">
          {PAIN_POINTS.map((point, i) => {
            const Icon = iconMap[point.icon];
            return (
              <motion.div
                key={i}
                className="rounded-2xl border border-red-100 bg-red-50/50 p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Icon className="h-10 w-10 text-red-400 mx-auto" />
                <p className="text-4xl font-black text-red-600 mt-4">
                  {point.stat}
                  <span className="text-lg font-medium text-red-400">
                    {point.unit}
                  </span>
                </p>
                <p className="text-sm text-slate-600 mt-3">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Transition Prompt */}
        <motion.p
          className="mt-12 text-center text-lg italic text-slate-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Transitioning to a modern solar architecture mitigates these inefficiencies.
        </motion.p>

        {/* Bouncing Arrow */}
        <motion.div
          className="mt-4 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ArrowDown className="h-6 w-6 text-slate-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
