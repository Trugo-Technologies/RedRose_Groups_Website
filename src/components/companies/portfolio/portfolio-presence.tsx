"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { portfolioPresenceMetrics } from "@/lib/companies-data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function PortfolioPresence() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-[#FFFCFA]"
      aria-labelledby="portfolio-presence-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="portfolio-presence-heading"
            eyebrow="Group Presence"
            title="Scale with substance."
            description="Numbers that reflect decades of disciplined growth — not vanity metrics."
            align="center"
            className="mb-12 md:mb-16"
          />

          <div className="mx-auto grid max-w-5xl gap-px overflow-hidden rounded-[1.5rem] border border-[#E8E0D6] bg-[#E8E0D6] sm:grid-cols-2 lg:grid-cols-5">
            {portfolioPresenceMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease,
                }}
                className={cn(
                  "bg-[#FFFCFA] px-5 py-10 text-center",
                  index === 0 && "sm:col-span-2 lg:col-span-1"
                )}
              >
                {metric.value !== null ? (
                  <Counter
                    value={metric.value}
                    suffix={metric.suffix}
                    valueClassName="text-primary text-[clamp(2rem,3.5vw,2.75rem)]"
                  />
                ) : (
                  <p className="font-[family-name:var(--font-playfair)] text-[clamp(1.65rem,3vw,2.25rem)] text-primary">
                    {metric.display}
                  </p>
                )}
                <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-[#1E1E1E] uppercase">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-sm text-[#6B7280]">{metric.detail}</p>
              </motion.div>
            ))}
          </div>

          <FadeIn delay={0.15} className="mx-auto mt-12 max-w-2xl text-center">
            <p className="font-[family-name:var(--font-playfair)] text-xl leading-relaxed text-[#1E1E1E] md:text-2xl">
              A diversified Indian business group — rooted in Hyderabad, trusted
              across industries and communities.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
