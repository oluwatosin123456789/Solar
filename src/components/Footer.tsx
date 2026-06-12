"use client";

import Link from "next/link";
import { Sun, MapPin, Phone, Mail, MessageCircle, ExternalLink, Twitter, Linkedin } from "lucide-react";
import { COMPANY, FOOTER_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import type { LucideIcon } from "lucide-react";

// Add brand icon imports here when real social URLs are set in constants.ts
const ICON_MAP: Record<string, LucideIcon> = {
  MessageCircle,
  Twitter,
  Linkedin,
};

export default function Footer() {
  const activeSocialLinks = SOCIAL_LINKS.filter((s) => s.href !== "");

  return (
    <footer className="bg-[#0A0F1A] py-16 px-5 text-white sm:px-6 lg:px-8">
      <div className="container-custom">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Sun className="h-6 w-6 text-amber-500" />
              <span className="text-lg font-bold tracking-tight text-white">
                KUDOS ENERGY
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400">{COMPANY.tagline}</p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Quick Links
            </h4>
            <nav className="flex flex-col">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block py-1 text-sm text-slate-400 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Services
            </h4>
            <nav className="flex flex-col">
              {FOOTER_LINKS.services.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block py-1 text-sm text-slate-400 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
                <span className="text-sm text-slate-400">{COMPANY.address}</span>
              </div>
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
              >
                <Phone className="h-4 w-4 flex-shrink-0" />
                {COMPANY.phone}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
              >
                <Mail className="h-4 w-4 flex-shrink-0" />
                {COMPANY.email}
              </a>

              {activeSocialLinks.length > 0 && (
                <div className="mt-4 flex gap-3">
                  {activeSocialLinks.map((social) => {
                    const Icon = ICON_MAP[social.icon] ?? ExternalLink;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-400 transition hover:bg-amber-500 hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 KUDOS Energy. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Website by Native Labs</p>
        </div>
      </div>
    </footer>
  );
}
