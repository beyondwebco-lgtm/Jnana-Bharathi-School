import React from "react";
import { siteConfig } from "@/config/site";

interface SchoolCrestProps {
  className?: string;
  size?: number;
  variant?: "dark" | "light";
}

export function SchoolCrest({
  className = "",
  size = 46,
  variant = "light",
}: SchoolCrestProps) {
  const ringStyle =
    variant === "dark"
      ? "ring-2 ring-gold-500/70 bg-navy-900"
      : "ring-1 ring-navy-900/15 bg-white";

  return (
    <img
      src={siteConfig.logoPath}
      alt="Jnana Bharathi School, Kalyandurg Official Logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-full object-cover shadow-xs ${ringStyle} ${className}`}
    />
  );
}
