"use client";

import { Award, Handshake, Lightbulb, HeartHandshake, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const pillars: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Quality",
    description:
      "We strive to provide the highest quality services for complete customer satisfaction.",
    icon: Award,
  },
  {
    title: "Trust",
    description:
      "Relationships are built through honesty, integrity and responsibility.",
    icon: Handshake,
  },
  {
    title: "Innovation",
    description:
      "We approach every venture with creativity, craftsmanship and continuous improvement.",
    icon: Lightbulb,
  },
  {
    title: "Responsibility",
    description:
      "Growth is meaningful only when it benefits people and society.",
    icon: HeartHandshake,
  },
];

export function AboutDrivesUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-[#FAF7F2]"
      aria-labelledby="about-drives-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mb-16 max-w-2xl md:mb-20">
            <p
              className="text-sm font-semibold tracking-[0.22em] uppercase"
              style={{ color: RED }}
            >
              What Drives Us
            </p>
            <h2
              id="about-drives-heading"
              className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] text-[#1D1D1D]"
            >
              A philosophy,
              <br />
              not a checklist.
            </h2>
          </FadeIn>

          <div className="grid gap-12 border-t border-[#E8E0D6] pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={
                    reduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease,
                  }}
                  className="group"
                >
                  <Icon
                    className="h-7 w-7 transition duration-300 group-hover:scale-110"
                    style={{ color: RED }}
                    strokeWidth={1.4}
                    aria-hidden
                  />
                  <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl tracking-wide text-[#1D1D1D] uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-[1.05rem] leading-[1.75] text-[#5F6368]">
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
