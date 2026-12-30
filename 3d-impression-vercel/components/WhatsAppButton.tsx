"use client";

import { useState } from "react";
import { instagramHandle } from "@/lib/instagram";
import { buildWhatsAppUrl, hasWhatsAppConfigured } from "@/lib/whatsapp";

function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="wa-icon"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function WhatsAppButton({
  message,
  label = "WhatsApp",
  className = "btn btn-secondary",
  compact = false,
  fullWidth = false,
}: {
  message?: string;
  label?: string;
  className?: string;
  compact?: boolean;
  fullWidth?: boolean;
}) {
  const [showPendingHint, setShowPendingHint] = useState(false);
  const href = buildWhatsAppUrl(message);

  if (href && hasWhatsAppConfigured) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${className}${fullWidth ? " w-full" : ""}`}
      >
        <WhatsAppIcon />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <span className={`${compact ? "wa-fallback-inline" : "wa-fallback-wrap"}${fullWidth ? " wa-full" : ""}`}>
      <button
        type="button"
        onClick={() => setShowPendingHint((prev) => !prev)}
        className={`${className}${fullWidth ? " w-full" : ""}`}
        aria-expanded={showPendingHint}
      >
        <WhatsAppIcon />
        <span>{label}</span>
      </button>
      {showPendingHint && (
        <span role="status" className="wa-hint">
          WhatsApp estará disponible al configurar <code>WHATSAPP_NUMBER</code> en <code>lib/whatsapp.ts</code>. Mientras tanto, escríbenos por Instagram ({instagramHandle}).
        </span>
      )}
    </span>
  );
}
