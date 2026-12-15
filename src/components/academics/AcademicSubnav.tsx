"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Academics Overview", href: "/academics" },
  {
    label: "IIT-JEE Foundation",
    href: "/academics/iit-jee-foundation",
  },
  {
    label: "Robotics, AI & Coding",
    href: "/academics/technology",
  },
];

export function AcademicSubnav() {
  const pathname = usePathname();

  return (
    <div className="border-b border-slate-200 bg-ice-50/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Academic pages"
          className="flex flex-wrap gap-2 py-3.5"
        >
          {tabs.map((tab) => {
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-navy-900 text-white shadow-xs"
                    : "bg-white text-charcoal-900 border border-slate-200 hover:border-royal-600/40 hover:text-royal-600"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
