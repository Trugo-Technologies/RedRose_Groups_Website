"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/ui/fade-in";
import { portfolioHeroStats } from "@/lib/companies-data";
import { assets } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function PortfolioHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-svh items-end overflow-hidden"
      aria-label="Companies hero"
    >
      <div className="absolute inset-0">
        <Image
          src={assets.whoWeAre.realEstateTower}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,5,6,0.78)_0%,rgba(10,5,6,0.45)_48%,rgba(10,5,6,0.2)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,5,6,0.25)_0%,transparent_35%,rgba(10,5,6,0.88)_100%)]" />
      </div>

      <div className="container-site relative z-10 w-full pb-20 pt-36 md:pb-24 md:pt-44">
        <div className="container-content">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-sm font-semibold tracking-[0.22em] text-[#C9A227] uppercase"
          >
            Our Companies
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
            className="mt-5 max-w-4xl font-[family-name:var(--font-playfair)] text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.05] text-white text-balance"
          >
            Building Businesses Across Every Industry Since 1980.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease }}
            className="mt-6 max-w-xl text-lg leading-[1.7] text-white/75"
          >
            From consumer brands to real estate, hospitality, healthcare, and
            community impact — one group shaping lasting value across India.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease }}
            className="mt-9"
          >
            <Button asChild size="lg" variant="secondary">
              <a href="#portfolio-intro">
                Explore Portfolio
                <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </Button>
          </motion.div>

          <FadeIn delay={0.35} className="mt-16 border-t border-white/15 pt-8 md:mt-20">
            <div className="grid grid-cols-3 gap-6 max-w-2xl">
              {portfolioHeroStats.map((stat) => (
                <div key={stat.label}>
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    valueClassName="text-white text-[clamp(1.75rem,3.5vw,2.5rem)]"
                    className="text-left"
                  />
                  <p className="mt-1 text-[0.7rem] font-semibold tracking-[0.14em] text-white/55 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
