"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Factory,
  Heart,
  HeartPulse,
  Lightbulb,
  Package,
  ShoppingBag,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const verticals: {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    id: "fmcg",
    label: "FMCG",
    description:
      "Natural spices and everyday essentials crafted with certified quality for kitchens across India.",
    icon: Package,
  },
  {
    id: "pan-masala",
    label: "Pan Masala",
    description:
      "Premium pan masala brands trusted across South India — built on consistency and craft.",
    icon: Sparkles,
  },
  {
    id: "consumer",
    label: "Consumer Brands",
    description:
      "Retail and food brands serving neighbourhoods and families with everyday reliability.",
    icon: ShoppingBag,
  },
  {
    id: "real-estate",
    label: "Real Estate",
    description:
      "Homes, villas and commercial projects designed to last — rooted in Hyderabad and beyond.",
    icon: Building2,
  },
  {
    id: "hospitality",
    label: "Hospitality",
    description:
      "Convention and celebration venues for landmark occasions, weddings, and gatherings.",
    icon: Factory,
  },
  {
    id: "led",
    label: "LED & Electrical",
    description:
      "Modern lighting solutions engineered for performance, efficiency, and design.",
    icon: Lightbulb,
  },
  {
    id: "healthcare",
    label: "Healthcare",
    description:
      "Precision medical and ophthalmic equipment advancing care through WIIZ Health Tech.",
    icon: HeartPulse,
  },
  {
    id: "trust",
    label: "Charitable Trust",
    description:
      "Education, healthcare and welfare programmes for communities in need — impact beyond business.",
    icon: Heart,
  },
];

export function AboutEcosystem() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(verticals[0].id);
  const active = verticals.find((v) => v.id === activeId) ?? verticals[0];
  const ActiveIcon = active.icon;
  const activeIndex = verticals.findIndex((v) => v.id === activeId);

  return (
    <section
      className="section-space relative overflow-hidden bg-gradient-to-b from-[#F5EEE8] to-[#FFFCFA]"
      aria-labelledby="about-ecosystem-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#A51E22]/[0.05] blur-3xl"
      />

      {/* <div className="container-site relative">
        <div className="container-content">
          <FadeIn className="mb-12 max-w-2xl md:mb-16">
            <p
              className="text-sm font-semibold tracking-[0.22em] uppercase"
              style={{ color: RED }}
            >
              Growing Together
            </p>
            <h2
              id="about-ecosystem-heading"
              className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] text-[#1D1D1D]"
            >
              One Group.
              <br />
              Eight enterprises.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-[1.75] text-[#5F6368]">
              Select a vertical to explore how Red Rose Group grows across
              industries — connected by quality, trust, and shared purpose.
            </p>
          </FadeIn>

          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
           
            <div className="lg:col-span-5">
              <div className="sticky top-28 overflow-hidden rounded-[1.5rem] border border-[#E8D5CE] bg-[#2A1517] p-8 shadow-[0_20px_50px_rgba(42,21,23,0.2)] md:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#A51E22]/30 blur-2xl"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#F5D0D2]">
                        <ActiveIcon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <span className="font-[family-name:var(--font-playfair)] text-4xl text-white/20">
                        {String(activeIndex + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-8 text-[0.7rem] font-semibold tracking-[0.2em] text-[#E8B4B6] uppercase">
                      Business Vertical
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3vw,2.35rem)] leading-tight text-white">
                      {active.label}
                    </h3>
                    <p className="mt-5 text-base leading-[1.75] text-white/70">
                      {active.description}
                    </p>

                    <Link
                      href="/companies"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#F5D0D2] transition hover:gap-3"
                    >
                      Explore Companies
                      <span aria-hidden>→</span>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

          
            <div className="lg:col-span-7">
              <ul className="overflow-hidden rounded-[1.5rem] border border-[#E8D5CE] bg-white shadow-[0_12px_36px_rgba(40,24,16,0.05)]">
                {verticals.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = item.id === activeId;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveId(item.id)}
                        onFocus={() => setActiveId(item.id)}
                        onClick={() => setActiveId(item.id)}
                        className={cn(
                          "group flex w-full items-center gap-4 border-b border-[#F0E6DF] px-5 py-4 text-left transition duration-300 last:border-b-0 md:gap-5 md:px-6 md:py-5",
                          isActive
                            ? "bg-[#FFF8F6]"
                            : "bg-white hover:bg-[#FAF7F2]"
                        )}
                      >
                        <span
                          className={cn(
                            "font-[family-name:var(--font-playfair)] text-lg tabular-nums transition",
                            isActive ? "text-[#A51E22]" : "text-[#D4C4BA]"
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition duration-300",
                            isActive
                              ? "bg-[#A51E22] text-white"
                              : "bg-[#A51E22]/[0.07] text-[#A51E22]"
                          )}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block font-medium transition",
                              isActive ? "text-[#A51E22]" : "text-[#1D1D1D]"
                            )}
                          >
                            {item.label}
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 block truncate text-sm text-[#6B7280] transition md:hidden",
                              isActive ? "opacity-100" : "opacity-70"
                            )}
                          >
                            {item.description}
                          </span>
                        </span>

                        <span
                          className={cn(
                            "hidden h-2 w-2 shrink-0 rounded-full transition md:block",
                            isActive ? "bg-[#A51E22]" : "bg-transparent"
                          )}
                          aria-hidden
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}
