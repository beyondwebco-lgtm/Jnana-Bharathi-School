import React from "react";
import {
  Calculator,
  Lightbulb,
  MessageCircle,
  Mic,
  Palette,
  Sparkles,
} from "lucide-react";
import { skillProgrammes } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const skillIcons = {
  "message-circle": MessageCircle,
  calculator: Calculator,
  sparkles: Sparkles,
  palette: Palette,
  mic: Mic,
  lightbulb: Lightbulb,
};

export function SkillDevelopmentSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skill Development Programmes"
          title="Developing Skills Beyond Academics"
          description="Building confidence, mathematical agility, clear expression and creative thinking alongside core school subjects."
          align="center"
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillProgrammes.map((skill, idx) => {
            const Icon = skillIcons[skill.iconName];
            return (
              <StaggerItem key={skill.id}>
                <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-ivory-50 p-6 transition-all hover:border-royal-600/40 hover:bg-white hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ice-50 text-royal-600 transition-colors group-hover:bg-navy-900 group-hover:text-gold-400">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-sm font-semibold text-gold-600">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-royal-600 uppercase">
                    {skill.focus}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-navy-900">
                    {skill.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {skill.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
