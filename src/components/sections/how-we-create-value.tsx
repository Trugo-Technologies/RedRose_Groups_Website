"use client";

import {
  BadgeCheck,
  Factory,
  Handshake,
  Leaf,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const springPop = { type: "spring" as const, stiffness: 320, damping: 18 };

const steps: {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Source Quality",
    description:
      "We carefully select trusted materials and partners to ensure consistent excellence.",
    icon: Leaf,
  },
  {
    number: "02",
    title: "Manufacturing",
    description:
      "Modern production facilities combine craftsmanship with efficiency.",
    icon: Factory,
  },
  {
    number: "03",
    title: "Quality Assurance",
    description:
      "Every product and service follows rigorous quality standards before reaching customers.",
    icon: BadgeCheck,
  },
  {
    number: "04",
    title: "Distribution",
    description:
      "Strong supply chains and reliable operations ensure timely delivery across regions.",
    icon: Truck,
  },
  {
    number: "05",
    title: "Customer Trust",
    description:
      "Long-term relationships are built through reliability, transparency, and service.",
    icon: Handshake,
  },
  {
    number: "06",
    title: "Sustainable Growth",
    description:
      "Continuous innovation enables Red Rose Group to expand responsibly across industries.",
    icon: TrendingUp,
  },
];

function MilestoneIcon({
  icon: Icon,
  index,
  size = "lg",
  reduceMotion,
}: {
  icon: LucideIcon;
  index: number;
  size?: "sm" | "lg";
  reduceMotion: boolean | null;
}) {
  const isLg = size === "lg";

  return (
    <motion.div
      initial={reduceMotion ? false : { scale: 0.55, opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { scale: 1, opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        ...springPop,
        delay: 0.2 + index * 0.1,
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -8,
              scale: 1.08,
              transition: { type: "spring", stiffness: 400, damping: 16 },
            }
      }
      className={cn(
        "relative z-10 flex shrink-0 items-center justify-center rounded-full",
        isLg ? "h-[4.5rem] w-[4.5rem]" : "h-12 w-12"
      )}
    >
      {/* Soft pulse ring */}
      {!reduceMotion ? (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border border-[#8B1E1E]/25"
          animate={{ scale: [1, 1.22, 1], opacity: [0.55, 0, 0.55] }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.25,
          }}
        />
      ) : null}

      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center rounded-full",
          "border border-[#8B1E1E]/20 bg-gradient-to-br from-[#8B1E1E]/12 via-[#FFF5F5] to-[#FFFCFA]",
          "shadow-[0_8px_24px_rgba(139,30,30,0.16),0_0_0_4px_rgba(139,30,30,0.06)]",
          "transition-shadow duration-300",
          "group-hover:border-[#8B1E1E]/45 group-hover:shadow-[0_16px_36px_rgba(139,30,30,0.28),0_0_0_6px_rgba(139,30,30,0.1),0_0_28px_rgba(139,30,30,0.18)]"
        )}
      >
        <motion.span
          initial={reduceMotion ? false : { scale: 0.7, rotate: -12 }}
          whileInView={reduceMotion ? undefined : { scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            ...springPop,
            delay: 0.32 + index * 0.1,
          }}
          className="inline-flex"
        >
          <Icon
            className={cn(
              "text-[#8B1E1E] transition-transform duration-300 group-hover:scale-110",
              isLg ? "h-7 w-7" : "h-5 w-5"
            )}
            strokeWidth={1.75}
            aria-hidden
          />
        </motion.span>
      </div>
    </motion.div>
  );
}

export function HowWeCreateValue() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-we-create-value"
      className="section-space relative overflow-hidden bg-[#FFFCFA]"
      aria-labelledby="how-we-create-value-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,30,30,0.045),transparent_55%)]"
      />

      <div className="container-site relative">
        <div className="container-content">
          <SectionHeader
            titleId="how-we-create-value-heading"
            eyebrow="How We Create Value"
            title="Excellence at Every Step"
            description="From sourcing premium materials to delivering trusted products and services, every Red Rose Group business follows one shared commitment—quality, integrity, and long-term value."
            align="center"
            className="mb-14 md:mb-16"
          />

          {/* Desktop / tablet horizontal journey */}
          <div className="relative hidden md:block">
            <div className="absolute top-[2.25rem] right-[8%] left-[8%] hidden h-px overflow-hidden lg:block">
              <motion.div
                aria-hidden
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={reduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.35, ease, delay: 0.1 }}
                className="h-full origin-left bg-gradient-to-r from-[#E8E0D6] via-[#8B1E1E]/45 to-[#E8E0D6] shadow-[0_0_14px_rgba(139,30,30,0.22)]"
              />
            </div>

            <ol className="relative grid grid-cols-3 gap-x-5 gap-y-10 lg:grid-cols-6 lg:gap-x-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.li
                    key={step.number}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }
                    }
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
                    }
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.18 + index * 0.1,
                      ease,
                    }}
                    className="group relative flex flex-col items-center text-center"
                  >
                    <MilestoneIcon
                      icon={Icon}
                      index={index}
                      size="lg"
                      reduceMotion={reduceMotion}
                    />

                    <article
                      className={cn(
                        "mt-6 flex w-full flex-col rounded-[1.35rem] border border-[#E8E0D6] bg-[#FAF7F2] px-3.5 py-5",
                        "shadow-[var(--shadow-soft)] transition-all duration-300 ease-out",
                        "group-hover:-translate-y-2 group-hover:border-[#8B1E1E]/20 group-hover:shadow-[0_16px_36px_rgba(40,24,16,0.1),0_0_20px_rgba(139,30,30,0.1)]"
                      )}
                    >
                      <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-[#8B1E1E] uppercase">
                        Step {step.number}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-lg leading-snug text-[#1E1E1E] lg:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                        {step.description}
                      </p>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          {/* Mobile vertical journey */}
          <div className="relative md:hidden">
            <motion.div
              aria-hidden
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={reduceMotion ? undefined : { scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.2, ease }}
              className="absolute top-4 bottom-4 left-[1.4rem] w-px origin-top bg-gradient-to-b from-[#E8E0D6] via-[#8B1E1E]/45 to-[#E8E0D6]"
            />

            <ol className="relative space-y-5">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.li
                    key={step.number}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }
                    }
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
                    }
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.08,
                      ease,
                    }}
                    className="group relative flex gap-4 pl-0"
                  >
                    <MilestoneIcon
                      icon={Icon}
                      index={index}
                      size="sm"
                      reduceMotion={reduceMotion}
                    />

                    <article
                      className={cn(
                        "flex-1 rounded-[1.35rem] border border-[#E8E0D6] bg-[#FAF7F2] px-4 py-4",
                        "shadow-[var(--shadow-soft)] transition-all duration-300",
                        "group-hover:-translate-y-2 group-hover:border-[#8B1E1E]/20 group-hover:shadow-[0_16px_36px_rgba(40,24,16,0.1)]"
                      )}
                    >
                      <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-[#8B1E1E] uppercase">
                        Step {step.number}
                      </p>
                      <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-lg leading-snug text-[#1E1E1E]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
                        {step.description}
                      </p>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
