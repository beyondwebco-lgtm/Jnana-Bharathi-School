"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingContactActions() {
  const hasPhone = Boolean(
    siteConfig.contact.phoneHref && siteConfig.contact.phoneDisplay
  );
  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);

  if (!hasPhone && !hasWhatsApp) {
    return null;
  }

  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-6"
      aria-label="Quick contact actions"
    >
      {hasWhatsApp && (
        <a
          href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-500"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}
      {hasPhone && (
        <a
          href={siteConfig.contact.phoneHref!}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-navy-900 border border-gold-500/60 px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-navy-800"
          aria-label={`Call ${siteConfig.schoolName}`}
        >
          <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span className="hidden sm:inline">Call Office</span>
        </a>
      )}
    </div>
  );
}
