"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { portfolioGrowthTimeline } from "@/lib/companies-data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function PortfolioTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space overflow-hidden bg-[#12080a] text-white"
      aria-labelledby="portfolio-timeline-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="portfolio-timeline-heading"
            eyebrow="Growth Timeline"
            title="The evolution of Red Rose Group"
            description="From a single manufacturing unit to a diversified portfolio spanning industries and communities."
            light
            className="mb-12 md:mb-16"
          />

          <FadeIn>
            <div className="relative">
              <motion.div
                aria-hidden
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={reduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.2, ease }}
                className="absolute top-5 right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-[#C9A227]/50 via-white/20 to-transparent md:block"
              />

              <ol className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:thin] md:grid md:grid-cols-6 md:gap-4 md:overflow-visible md:pb-0">
                {portfolioGrowthTimeline.map((item, index) => (
                  <motion.li
                    key={`${item.year}-${item.title}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease,
                    }}
                    className="relative w-[220px] shrink-0 md:w-auto"
                  >
                    <span
                      className={cn(
                        "relative z-10 mb-5 flex h-2.5 w-2.5 rounded-full",
                        index % 2 === 0 ? "bg-[#C9A227]" : "bg-white/40"
                      )}
                    />
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#C9A227] uppercase">
                      {item.year}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-xl leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                      {item.description}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
