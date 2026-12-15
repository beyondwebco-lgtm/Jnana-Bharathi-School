import React from "react";
import { Check } from "lucide-react";
import { whyChooseReasons } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section className="bg-architectural-grid border-t border-slate-200/80 bg-ivory-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Jnana Bharathi School?"
          title="The Right Foundation for Your Child's Future"
          description="Fifteen pillars uniting over three decades of institutional trust with modern academics, technology and student care."
          align="center"
        />

        <StaggerContainer
          staggerDelay={0.04}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChooseReasons.map((reason) => (
            <StaggerItem key={reason}>
              <div className="flex h-full items-center gap-3.5 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-2xs transition-all hover:border-gold-500/60 hover:shadow-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-navy-900 sm:text-[15px]">
                  {reason}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
