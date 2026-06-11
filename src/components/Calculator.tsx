"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Zap, ArrowRight } from "lucide-react";
import {
  calculateSavings,
  type CalculatorInputs,
  type PropertyType,
  type BackupPreference,
} from "@/lib/calculator";
import { formatNaira, getWhatsAppUrl } from "@/lib/constants";

const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
];

const BACKUP_OPTIONS: { value: BackupPreference; label: string }[] = [
  { value: "full", label: "Full backup" },
  { value: "partial", label: "Partial" },
  { value: "daytime", label: "Daytime only" },
];

function sliderStyle(value: number, min: number, max: number): React.CSSProperties {
  const pct = ((value - min) / (max - min)) * 100;
  return {
    background: `linear-gradient(to right, #F59E0B 0%, #F59E0B ${pct}%, #e2e8f0 ${pct}%, #e2e8f0 100%)`,
  };
}

export default function Calculator() {
  const [monthlyElectricity, setMonthlyElectricity] = useState(50000);
  const [monthlyFuel, setMonthlyFuel] = useState(100000);
  const [propertyType, setPropertyType] = useState<PropertyType>("residential");
  const [backupPreference, setBackupPreference] = useState<BackupPreference>("full");
  const [savingsView, setSavingsView] = useState<"monthly" | "annual">("monthly");

  const inputs: CalculatorInputs = useMemo(
    () => ({ monthlyElectricity, monthlyFuel, propertyType, backupPreference }),
    [monthlyElectricity, monthlyFuel, propertyType, backupPreference]
  );

  const result = useMemo(() => calculateSavings(inputs), [inputs]);

  const whatsAppMessage = `Hi! I used the Uwana Energy calculator. My monthly electricity bill is ${formatNaira(monthlyElectricity)}, generator/fuel cost is ${formatNaira(monthlyFuel)} (${propertyType}, ${backupPreference} backup). The calculator recommended a ${result.recommendedSystem}. I'd like to get an exact quote.`;

  const breakdownRows = [
    { label: "Solar Panels", value: result.breakdown.panels },
    { label: "Inverter", value: result.breakdown.inverter },
    { label: "Battery Storage", value: result.breakdown.battery },
    { label: "Installation", value: result.breakdown.installation },
    { label: "Wiring & Accessories", value: result.breakdown.wiring },
  ];

  const heroSavings = savingsView === "monthly" ? result.monthlySavings : result.annualSavings;
  const heroLabel = savingsView === "monthly" ? "/month" : "/year";

  return (
    <section id="calculator" className="section-padding bg-white">
      <div className="container-custom">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="section-heading">Energy Infrastructure ROI Calculator</h2>
          <p className="section-subheading mx-auto text-center">
            Calculate projected operational savings based on your current expenditure.
          </p>
        </motion.div>

        {/* ── Calculator Grid ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 grid gap-6 lg:grid-cols-2"
        >
          {/* ━━ LEFT — Inputs ━━ */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            {/* Slider 1: Electricity */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700">
                  Monthly Electricity Bill
                </label>
                <span className="text-sm font-semibold text-slate-900">
                  {formatNaira(monthlyElectricity)}
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={500000}
                step={10000}
                value={monthlyElectricity}
                onChange={(e) => setMonthlyElectricity(Number(e.target.value))}
                className="mt-3 w-full"
                style={sliderStyle(monthlyElectricity, 10000, 500000)}
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>{formatNaira(10000)}</span>
                <span>{formatNaira(500000)}</span>
              </div>
            </div>

            {/* Slider 2: Fuel */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700">
                  Monthly Generator/Fuel Cost
                </label>
                <span className="text-sm font-semibold text-slate-900">
                  {formatNaira(monthlyFuel)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={500000}
                step={10000}
                value={monthlyFuel}
                onChange={(e) => setMonthlyFuel(Number(e.target.value))}
                className="mt-3 w-full"
                style={sliderStyle(monthlyFuel, 0, 500000)}
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>{formatNaira(0)}</span>
                <span>{formatNaira(500000)}</span>
              </div>
            </div>

            {/* Property Type */}
            <div className="mt-6">
              <label className="text-sm font-medium text-slate-700">Property Type</label>
              <div className="mt-2 flex gap-2">
                {PROPERTY_TYPES.map((pt) => (
                  <button
                    key={pt.value}
                    onClick={() => setPropertyType(pt.value)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      propertyType === pt.value
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {pt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Backup Preference */}
            <div className="mt-6">
              <label className="text-sm font-medium text-slate-700">Backup Preference</label>
              <div className="mt-2 flex gap-2">
                {BACKUP_OPTIONS.map((bp) => (
                  <button
                    key={bp.value}
                    onClick={() => setBackupPreference(bp.value)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      backupPreference === bp.value
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {bp.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ━━ RIGHT — Results ━━ */}
          <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 sm:p-6">
            {/* Toggle */}
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">
                Your Estimated Savings
              </p>
              <div className="flex rounded-full border border-slate-200 bg-white p-0.5 text-xs font-medium">
                <button
                  onClick={() => setSavingsView("monthly")}
                  className={`rounded-full px-3 py-1 transition ${
                    savingsView === "monthly"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setSavingsView("annual")}
                  className={`rounded-full px-3 py-1 transition ${
                    savingsView === "annual"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Annual
                </button>
              </div>
            </div>

            {/* Hero savings number */}
            <p className="mt-2 text-4xl font-black text-emerald-600">
              {formatNaira(heroSavings)}
              <span className="ml-1 text-base font-medium text-slate-400">{heroLabel}</span>
            </p>

            {/* 5-year + 25-year grid */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/70 p-4">
                <p className="text-xs font-medium text-slate-400">5-Year Net Savings</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {formatNaira(result.fiveYearSavings)}
                </p>
              </div>
              <div className="rounded-xl bg-white/70 p-4">
                <p className="text-xs font-medium text-slate-400">Payback Period</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {result.paybackYears} yrs
                </p>
              </div>
            </div>

            {/* Recommended system */}
            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400">Recommended System</p>
              <p className="mt-1 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <Zap className="h-5 w-5 text-amber-500" />
                {result.recommendedSystem}
              </p>
            </div>

            {/* Cost breakdown */}
            <div className="mt-4 rounded-xl border border-slate-100 bg-white p-3">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Cost Breakdown
              </p>
              <div className="space-y-2">
                {breakdownRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{row.label}</span>
                    <span className="font-medium text-slate-700">{formatNaira(row.value)}</span>
                  </div>
                ))}
                <div className="border-t border-slate-100 pt-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-900">Total Investment</span>
                    <span className="font-bold text-slate-900">
                      {formatNaira(result.breakdown.total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 25-year */}
            <div className="mt-4 flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-slate-400">25-Year Total Savings</p>
                <p className="text-2xl font-black text-emerald-600">
                  {formatNaira(result.twentyFiveYearSavings)}
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href={getWhatsAppUrl(whatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3.5 font-semibold text-white transition hover:bg-amber-600"
            >
              Get Your Exact Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* ── Disclaimer ── */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-center text-xs text-slate-400"
        >
          * Projections are approximate and based on average Lagos utility rates. Actual ROI
          depends on load profile, structural orientation, and final system architecture.
          Request a site assessment for an exact engineering quote.
        </motion.p>
      </div>
    </section>
  );
}
