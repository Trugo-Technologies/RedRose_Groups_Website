"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { aboutCulturePillars } from "@/lib/about-data";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutStoryCulture() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-[#F8F4ED]"
      aria-labelledby="about-culture-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <div className="mb-12 grid items-end gap-8 md:mb-16 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
                Company Culture
              </p>
              <h2
                id="about-culture-heading"
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.25rem)] leading-[1.08] text-[#1E1E1E]"
              >
                The pillars that
                <br />
                shape how we work.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <p className="text-lg leading-[1.75] text-[#6B7280]">
                Across every enterprise, our culture remains consistent —
                purposeful, collaborative, and committed to relationships that
                last.
              </p>
            </FadeIn>
          </div>

          <ol className="divide-y divide-[#E8E0D6] border-y border-[#E8E0D6]">
            {aboutCulturePillars.map((pillar, index) => (
              <motion.li
                key={pillar.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease,
                }}
                className="group grid gap-4 py-8 transition duration-300 hover:bg-white/60 sm:grid-cols-12 sm:items-center sm:gap-8 sm:py-10"
              >
                <span className="font-[family-name:var(--font-playfair)] text-3xl text-primary/35 transition group-hover:text-primary sm:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-[#1E1E1E] sm:col-span-3 md:text-[1.75rem]">
                  {pillar.title}
                </h3>
                <p className="text-[1.05rem] leading-[1.7] text-[#6B7280] sm:col-span-7">
                  {pillar.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
