import React from "react";

interface RepresentativeImageBadgeProps {
  label?: string;
  className?: string;
}

export function RepresentativeImageBadge({
  label = "Representative Visual • Official Photo Pending",
  className = "",
}: RepresentativeImageBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-navy-950/80 px-2.5 py-1 text-[10px] font-medium tracking-wide text-slate-200 backdrop-blur-sm ${className}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-gold-400"
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
