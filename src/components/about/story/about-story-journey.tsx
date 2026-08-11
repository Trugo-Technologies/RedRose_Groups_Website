"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { aboutGrowthStory, aboutJourney } from "@/lib/about-data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutStoryJourney() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-[#FFFCFA]"
      aria-labelledby="about-journey-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
            <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
              {aboutGrowthStory.eyebrow}
            </p>
            <h2
              id="about-journey-heading"
              className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] text-[#1E1E1E]"
            >
              {aboutGrowthStory.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-[1.75] text-[#6B7280]">
              {aboutGrowthStory.lead}
            </p>
          </FadeIn>

          <div className="relative">
            <div
              aria-hidden
              className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-px bg-gradient-to-b from-primary/40 via-[#E8E0D6] to-transparent lg:block"
            />

            <ol className="space-y-16 lg:space-y-24">
              {aboutJourney.map((item, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <li
                    key={`${item.year}-${item.title}`}
                    className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                  >
                    <motion.div
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, x: isLeft ? -28 : 28 }
                      }
                      whileInView={
                        reduceMotion ? undefined : { opacity: 1, x: 0 }
                      }
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.7, ease }}
                      className={cn(
                        isLeft ? "lg:order-1" : "lg:order-2"
                      )}
                    >
                      <div className="relative aspect-[16/11] overflow-hidden rounded-[1.5rem] shadow-[0_16px_48px_rgba(40,24,16,0.1)]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 45vw"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, x: isLeft ? 28 : -28 }
                      }
                      whileInView={
                        reduceMotion ? undefined : { opacity: 1, x: 0 }
                      }
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.7, delay: 0.08, ease }}
                      className={cn(
                        "relative",
                        isLeft ? "lg:order-2 lg:pl-8" : "lg:order-1 lg:pr-8 lg:text-right"
                      )}
                    >
                      <span
                        aria-hidden
                        className="absolute top-2 left-1/2 hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-primary bg-[#FFFCFA] lg:block"
                        style={
                          isLeft
                            ? { left: "-2.05rem", transform: "none" }
                            : { right: "-2.05rem", left: "auto", transform: "none" }
                        }
                      />
                      <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
                        {item.year}
                      </p>
                      <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3vw,2.35rem)] text-[#1E1E1E]">
                        {item.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-4 text-[1.05rem] leading-[1.75] text-[#6B7280]",
                          isLeft ? "max-w-md" : "ml-auto max-w-md"
                        )}
                      >
                        {item.description}
                      </p>
                    </motion.div>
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
