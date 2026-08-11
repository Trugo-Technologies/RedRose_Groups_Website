"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

export function AboutLookingAhead() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="about-ahead-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #FAF7F2 0%, #F3E9E8 45%, #F0D9D9 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="container-site relative z-10">
        <div className="container-content mx-auto max-w-3xl text-center">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
            className="text-sm font-semibold tracking-[0.22em] uppercase"
            style={{ color: RED }}
          >
            Looking Ahead
          </motion.p>

          <motion.h2
            id="about-ahead-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
            className="mt-6 font-[family-name:var(--font-playfair)] text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.05] text-[#1D1D1D]"
          >
            The Story Continues.
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.16, ease }}
            className="mx-auto mt-8 max-w-xl text-lg leading-[1.75] text-[#5F6368]"
          >
            Our commitment to excellence, integrity and innovation continues with
            every generation. Explore our companies or connect with us to become
            part of the Red Rose journey.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24, ease }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              asChild
              size="lg"
              className="rounded-full text-white shadow-[0_12px_28px_rgba(165,30,34,0.25)]"
              style={{ backgroundColor: RED }}
            >
              <Link href="/companies">
                Explore Our Companies
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline-dark"
              className="rounded-full border-[#A51E22] text-[#A51E22] hover:bg-[#A51E22] hover:text-white"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
