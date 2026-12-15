import React from "react";
import { Award, Calendar, Cpu, GraduationCap } from "lucide-react";
import { institutionalHighlights } from "@/data/home";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const iconMap = {
  award: Award,
  calendar: Calendar,
  "graduation-cap": GraduationCap,
  cpu: Cpu,
};

export function HighlightsStrip() {
  return (
    <section
      aria-label="Institutional Highlights"
      className="relative z-20 border-b border-slate-200 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {institutionalHighlights.map((item) => {
            const Icon = iconMap[item.iconName];
            return (
              <StaggerItem key={item.id}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-ivory-50 p-6 transition-all hover:border-gold-500/60 hover:bg-white hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                      {item.value}
                    </span>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-colors group-hover:bg-royal-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <h2 className="font-sans text-sm font-bold text-navy-900 sm:text-base">
                      {item.label}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
