"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Building2,
  Factory,
  BatteryCharging,
  Wrench,
  Check,
  ArrowRight,
} from "lucide-react";
import { SERVICES, getWhatsAppUrl } from "@/lib/constants";

const iconMap = { Home, Building2, Factory, BatteryCharging, Wrench };

const TAB_LABELS = [
  { id: "residential", label: "Residential", icon: "Home" },
  { id: "commercial", label: "Commercial", icon: "Building2" },
  { id: "industrial", label: "Industrial", icon: "Factory" },
  { id: "battery", label: "Battery", icon: "BatteryCharging" },
  { id: "maintenance", label: "Maintenance", icon: "Wrench" },
] as const;

export default function Services() {
  const [activeTab, setActiveTab] = useState("residential");

  const activeService = SERVICES.find((s) => s.id === activeTab) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="section-padding bg-gradient-to-b from-slate-50/50 to-white"
    >
      <div className="container-custom">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="section-heading">Comprehensive Energy Capabilities</h2>
          <p className="section-subheading mx-auto text-center">
            Engineered power architectures for residential, commercial, and industrial applications.
          </p>
        </motion.div>

        {/* ── Tab Buttons ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {TAB_LABELS.map((tab) => {
            const Icon = iconMap[tab.icon as keyof typeof iconMap];
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* ── Tab Content ── */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
                {/* LEFT — Description */}
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 text-slate-500">
                    {activeService.description}
                  </p>

                  {/* Badges */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                      System: {activeService.systemSizes}
                    </span>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                      Best for: {activeService.bestFor}
                    </span>
                    {activeService.typicalSavings && (
                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                        Savings: {activeService.typicalSavings}
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <a
                    href={getWhatsAppUrl(activeService.ctaMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-600"
                  >
                    {activeService.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                {/* RIGHT — Includes */}
                <div>
                  <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    System Specifications
                  </p>
                  <ul className="space-y-2.5">
                    {activeService.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span className="text-sm text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
