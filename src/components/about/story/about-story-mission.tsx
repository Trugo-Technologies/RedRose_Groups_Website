"use client";

import {
  Compass,
  Eye,
  HeartHandshake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { aboutMissionVision } from "@/lib/about-data";

const ease = [0.22, 1, 0.36, 1] as const;

const pillars: {
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Mission",
    body: aboutMissionVision.mission,
    icon: Compass,
  },
  {
    title: "Vision",
    body: aboutMissionVision.vision,
    icon: Eye,
  },
  {
    title: "Core Values",
    body: aboutMissionVision.values
      .map((v) => v.title)
      .join(" · "),
    icon: Sparkles,
  },
  {
    title: "Leadership Philosophy",
    body: "Inclusive entrepreneurship, quality without compromise, and long-term trust across every enterprise we build.",
    icon: HeartHandshake,
  },
];

export function AboutStoryMission() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-[#FFFCFA]"
      aria-labelledby="about-mission-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
              Guiding Principles
            </p>
            <h2
              id="about-mission-heading"
              className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.25rem)] leading-[1.08] text-[#1E1E1E]"
            >
              What we stand for
            </h2>
          </FadeIn>

          <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            {pillars.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={
                    reduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease,
                  }}
                  className="group rounded-[1.5rem] border border-[#E8E0D6] bg-white p-8 shadow-[0_10px_30px_rgba(40,24,16,0.04)] transition duration-300 hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-[0_18px_42px_rgba(40,24,16,0.09)] md:p-10"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/15 bg-primary/5 text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl text-[#1E1E1E]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[1.05rem] leading-[1.75] text-[#6B7280]">
                    {item.body}
                  </p>
                  {item.title === "Core Values" ? (
                    <ul className="mt-5 space-y-2 border-t border-[#E8E0D6] pt-5">
                      {aboutMissionVision.values.map((value) => (
                        <li key={value.title} className="text-sm text-[#1E1E1E]">
                          <span className="font-semibold text-primary">
                            {value.title}.
                          </span>{" "}
                          <span className="text-[#6B7280]">
                            {value.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
