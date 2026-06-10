"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-50"
    >
      {/* Tooltip */}
      <span className="pointer-events-none absolute -top-10 right-0 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Chat with us
        {/* tooltip caret */}
        <span className="absolute -bottom-1 right-5 h-2 w-2 rotate-45 bg-slate-900" />
      </span>

      {/* Button */}
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform duration-200 hover:scale-110"
        style={{ animation: "whatsapp-pulse 2.5s ease-in-out infinite" }}
      >
        <MessageCircle className="h-6 w-6" />
      </div>
    </a>
  );
}
