"use client";

import Link from "next/link";
import {
  Award,
  Building2,
  Handshake,
  Layers,
  MapPin,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const impactStats: {
  icon: LucideIcon;
  value: number | null;
  display?: string;
  suffix?: string;
  label: string;
}[] = [
  {
    icon: Award,
    value: 34,
    suffix: "+",
    label: "Years of Excellence",
  },
  {
    icon: Building2,
    value: 7,
    suffix: "",
    label: "Business Divisions",
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Employees",
  },
  {
    icon: MapPin,
    value: null,
    display: "Across India",
    label: "Operations",
  },
  {
    icon: Handshake,
    value: null,
    display: "Millions",
    label: "Customers Reached",
  },
  {
    icon: Layers,
    value: null,
    display: "Trusted",
    label: "Across Multiple Industries",
  },
];

export function OurImpact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="our-impact"
      className="section-space relative overflow-hidden bg-[#F8F4ED]"
      aria-labelledby="our-impact-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(142,28,36,0.035),transparent_55%)]"
      />

      <div className="container-site relative">
        <div className="container-content">
          <SectionHeader
            titleId="our-impact-heading"
            eyebrow="Our Impact"
            title="Built on Trust. Driven by Impact."
            description="More than four decades of consistent growth across industries, communities, and partnerships."
            align="center"
            className="mb-12 md:mb-14"
          />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
            {impactStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <FadeIn key={stat.label} delay={index * 0.05}>
                  <article
                    className={cn(
                      "group flex h-full flex-col items-center rounded-[1.5rem] border border-[#E8E0D6] bg-white px-4 py-8 text-center md:px-6 md:py-9",
                      "shadow-[0_10px_30px_rgba(40,24,16,0.05)] transition-all duration-300 ease-out",
                      "hover:-translate-y-2 hover:shadow-[0_18px_42px_rgba(40,24,16,0.1)]"
                    )}
                  >
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#8E1C24]/12 bg-[#8E1C24]/06 text-[#8E1C24] transition duration-300 group-hover:border-[#8E1C24]/25 group-hover:bg-[#8E1C24]/1">
                      <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                    </div>

                    {stat.value !== null ? (
                      <Counter
                        value={stat.value}
                        suffix={stat.suffix}
                        valueClassName="text-[#1E1E1E] text-[clamp(2rem,4vw,2.75rem)]"
                      />
                    ) : (
                      <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={
                          reduceMotion ? undefined : { opacity: 1, y: 0 }
                        }
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.1 + index * 0.04,
                          ease,
                        }}
                        className="font-[family-name:var(--font-playfair)] text-[clamp(1.65rem,3.5vw,2.35rem)] leading-snug text-[#1E1E1E]"
                      >
                        {stat.display}
                      </motion.p>
                    )}

                    <p className="mt-3 text-[0.7rem] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                      {stat.label}
                    </p>
                  </article>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.2} className="mt-12 text-center md:mt-14">
            <p className="mx-auto max-w-2xl font-[family-name:var(--font-playfair)] text-lg leading-relaxed text-[#1E1E1E] md:text-xl">
              Building lasting value through quality, innovation, and
              responsible growth since 1980.
            </p>
            <div className="mt-7 flex justify-center">
              <Button asChild size="lg" variant="soft">
                <Link
                  href="/#timeline"
                  className="border-[#E8E0D6] text-[#8E1C24] hover:border-[#8E1C24]/30"
                >
                  Explore Our Journey
                  <span aria-hidden>→</span>
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
