import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`${isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase ${
          isCentered ? "justify-center" : ""
        } ${isDark ? "text-gold-400" : "text-royal-600"}`}
      >
        <span
          className={`h-[1.5px] w-6 ${isDark ? "bg-gold-500" : "bg-gold-500"}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
        {isCentered && (
          <span className="h-[1.5px] w-6 bg-gold-500" aria-hidden="true" />
        )}
      </div>

      <h2
        className={`mt-3 font-serif text-3xl font-bold leading-[1.18] sm:text-4xl lg:text-[2.65rem] ${
          isDark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
