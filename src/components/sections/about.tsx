"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="section-space relative overflow-hidden bg-[#FFFCFA]"
      aria-labelledby="who-we-are-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <FadeIn>
                <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
                  Who We Are
                </p>
              </FadeIn>

              <motion.h2
                id="who-we-are-heading"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.08, ease }}
                className="mt-5 max-w-3xl font-[family-name:var(--font-playfair)] text-[clamp(2.35rem,5vw,4rem)] leading-[1.05] text-balance"
              >
                Building Businesses.
                <br />
                <span className="text-brand-deep">Creating Lasting Value.</span>
              </motion.h2>
            </div>

            <FadeIn delay={0.12} className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-[1.05rem] leading-[1.75] text-text-secondary lg:ml-auto lg:text-right">
                A diversified business group spanning consumer brands, real
                estate, hospitality, healthcare, and industrial ventures —
                built on quality, innovation, and lasting trust.
              </p>
              <div className="mt-6 lg:flex lg:justify-end">
                <Button asChild variant="soft">
                  <Link href="/about">
                    Explore Our Legacy
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
