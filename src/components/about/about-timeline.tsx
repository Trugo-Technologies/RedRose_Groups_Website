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
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutTimeline } from "@/lib/about-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Flag,
  TrendingUp,
  Package,
  Building2,
  HeartPulse,
  Layers,
};

export function AboutTimeline() {
  return (
    <section className="section-space bg-[#12080a] text-white">
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            eyebrow="Company Timeline"
            title="Key milestones from 1980 to today"
            description="A visual journey of how Red Rose Group grew from a single unit into a diversified corporate family."
            light
            className="mb-10 md:mb-12"
          />

          <div className="relative">
            <div
              className="absolute top-3 bottom-3 left-[1.15rem] w-px bg-gradient-to-b from-secondary/35 via-white/12 to-transparent md:left-1/2 md:-translate-x-px"
              aria-hidden
            />

            <ol className="space-y-8 md:space-y-0">
              {aboutTimeline.map((item, index) => {
                const isLeft = index % 2 === 0;
                const Icon = iconMap[item.icon] ?? Flag;

                return (
                  <li
                    key={`${item.year}-${item.title}`}
                    className="relative md:grid md:grid-cols-2 md:gap-12 md:pb-12"
                  >
                    <FadeIn
                      direction={isLeft ? "left" : "right"}
                      delay={index * 0.05}
                      className={
                        isLeft
                          ? "md:col-start-1 md:pr-8 md:text-right"
                          : "md:col-start-2 md:pl-8"
                      }
                    >
                      <article
                        className={cn(
                          "ml-10 flex gap-4 rounded-[1.25rem] border bg-white/[0.05] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-secondary/40 md:ml-0 md:items-center",
                          item.highlight
                            ? "border-secondary/40"
                            : "border-white/10"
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
                        <div className={isLeft ? "md:order-1" : ""}>
                          <p className="font-[family-name:var(--font-playfair)] text-xl text-secondary md:text-2xl">
                            {item.year}
                          </p>
                          <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-lg md:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-white/65">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </FadeIn>

                    <span
                      className={cn(
                        "absolute top-8 left-[1.15rem] h-3 w-3 -translate-x-1/2 rounded-full bg-secondary md:left-1/2",
                        item.highlight
                          ? "shadow-[0_0_0_6px_rgba(201,162,39,0.28)]"
                          : "shadow-[0_0_0_5px_rgba(201,162,39,0.16)]"
                      )}
                      aria-hidden
                    />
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
