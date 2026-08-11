"use client";

import {
  Building2,
  Flag,
  HeartPulse,
  Layers,
  Package,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { timeline } from "@/lib/data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<string, LucideIcon> = {
  Flag,
  TrendingUp,
  Package,
  Building2,
  HeartPulse,
  Layers,
};

export function Timeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="timeline" className="section-space bg-[#12080a] text-white">
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            eyebrow="Company Journey"
            title="The story of how RR Group grew"
            description="From a single manufacturing unit in 1980 to a diversified business group serving industries and communities across India."
            light
            className="mb-10 md:mb-14"
          />

          <div className="relative">
            <motion.div
              aria-hidden
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={reduceMotion ? undefined : { scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.2, ease }}
              className="absolute top-4 bottom-4 left-[1.15rem] w-px origin-top bg-gradient-to-b from-secondary/35 via-white/12 to-transparent md:left-1/2 md:-translate-x-px"
            />

            <ol className="space-y-10 md:space-y-0">
              {timeline.map((item, index) => {
                const isLeft = index % 2 === 0;
                const Icon = iconMap[item.icon] ?? Flag;

                return (
                  <li
                    key={`${item.year}-${item.title}`}
                    className="relative md:grid md:grid-cols-2 md:gap-14 md:pb-14"
                  >
                    <FadeIn
                      direction={isLeft ? "left" : "right"}
                      delay={index * 0.06}
                      y={36}
                      className={
                        isLeft
                          ? "md:col-start-1 md:pr-10 md:text-right"
                          : "md:col-start-2 md:pl-10"
                      }
                    >
                      <article
                        className={cn(
                          "ml-12 flex gap-4 rounded-[1.25rem] border bg-white/[0.05] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition duration-300 ease-out hover:-translate-y-1 hover:border-secondary/40 md:ml-0 md:items-start",
                          item.highlight
                            ? "border-secondary/45"
                            : "border-white/12"
                        )}
                      >
                        <div
                          className={cn(
                            "inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-secondary/35 bg-secondary/10 text-secondary",
                            isLeft && "md:order-2"
                          )}
                        >
                          <Icon
                            className="h-6 w-6"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                        </div>
                        <div className={cn("min-w-0", isLeft && "md:order-1")}>
                          <p className="font-[family-name:var(--font-playfair)] text-2xl text-secondary md:text-[1.75rem]">
                            {item.year}
                          </p>
                          <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-xl text-white md:text-[1.35rem]">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-white/68 md:text-[0.95rem]">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </FadeIn>

                    <span
                      className={cn(
                        "absolute top-7 left-[1.15rem] flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full md:left-1/2",
                        item.highlight
                          ? "bg-secondary shadow-[0_0_0_7px_rgba(201,162,39,0.28)]"
                          : "bg-secondary shadow-[0_0_0_5px_rgba(201,162,39,0.16)]"
                      )}
                      aria-hidden
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#12080a]" />
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
