"use client";

import {
  Award,
  Clock,
  Factory,
  Handshake,
  HeartHandshake,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { trustHighlights, whyChooseUs } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Clock,
  Layers,
  Award,
  Factory,
  Handshake,
  HeartHandshake,
};

export function WhyChooseUs() {
  return (
    <section
      className="section-space relative overflow-hidden bg-[#FFFCFA]"
      aria-labelledby="why-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="why-heading"
            eyebrow="Why Choose Red Rose Group"
            title="Why Businesses Choose Red Rose Group"
            description="For more than four decades, Red Rose Group has built lasting relationships through quality, innovation, and responsible business practices."
            className="mb-14 md:mb-16"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {whyChooseUs.map((item, index) => {
              const Icon = iconMap[item.icon] ?? Award;
              return (
                <FadeIn key={item.title} delay={index * 0.06}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-[#E8E0D6] bg-[#FAF7F2] px-6 pt-7 pb-7 shadow-[var(--shadow-soft)] transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] md:px-7">
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition duration-300 ease-out group-hover:scale-x-100"
                    />

                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-deep/15 text-brand-deep transition duration-300 group-hover:bg-brand-deep/5">
                      <Icon
                        className="h-5 w-5 transition duration-300 group-hover:scale-110"
                        strokeWidth={1.4}
                        aria-hidden
                      />
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-playfair)] text-[1.3rem] leading-snug text-text-primary md:text-[1.4rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-[1.7] text-text-secondary">
                      {item.description}
                    </p>
                  </article>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.2} className="mt-14 md:mt-16">
            <div className="mx-auto max-w-3xl border-t border-border pt-10 text-center md:pt-12">
              <p className="font-[family-name:var(--font-playfair)] text-[clamp(1.2rem,2.4vw,1.55rem)] leading-snug text-balance text-text-primary">
                Building trusted partnerships through quality, integrity, and
                innovation since 1980.
              </p>
              <ul className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-0 sm:divide-x sm:divide-border">
                {trustHighlights.map((item) => (
                  <li
                    key={item.label}
                    className="px-0 text-sm tracking-[0.04em] text-text-secondary sm:px-6 md:px-8"
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
