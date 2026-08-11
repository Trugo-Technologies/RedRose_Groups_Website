"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const stats = [
  { label: "Founded", value: "1980" },
  { label: "Headquarters", value: "Hyderabad" },
  { label: "Business Verticals", value: "7+" },
  { label: "Years of Legacy", value: "40+" },
] as const;

export function AboutEditorialIntro() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[#FAF7F2] pt-32 pb-20 md:pt-44 md:pb-28"
      aria-labelledby="about-intro-heading"
    >
      <motion.div
        aria-hidden
        initial={reduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.15, ease, delay: 0.15 }}
        className="absolute top-36 bottom-24 left-[max(1.25rem,calc((100%-75rem)/2+1.25rem))] hidden w-px origin-top md:block lg:left-[max(2rem,calc((100%-75rem)/2+2rem))]"
        style={{
          background: `linear-gradient(180deg, ${RED}, rgba(165,30,34,0.15), transparent)`,
        }}
      />

      <div className="container-site relative">
        <div className="container-content">
          <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="max-w-3xl lg:col-span-7 md:pl-10">
              <motion.nav
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease }}
                aria-label="Breadcrumb"
                className="mb-10 text-sm text-[#6B7280]"
              >
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link
                      href="/"
                      className="transition hover:opacity-80"
                      style={{ color: "#6B7280" }}
                    >
                      Home
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li style={{ color: RED }}>About</li>
                </ol>
              </motion.nav>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.06, ease }}
                className="text-sm font-semibold tracking-[0.22em] uppercase"
                style={{ color: RED }}
              >
                Our Story
              </motion.p>

              <motion.h1
                id="about-intro-heading"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.12, ease }}
                className="mt-6 font-[family-name:var(--font-playfair)] text-[clamp(2.6rem,5.8vw,4.5rem)] leading-[1.05] text-[#1D1D1D] text-balance"
              >
                A Story Written in Trust Since 1980.
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.24, ease }}
                className="mt-8 max-w-xl text-lg leading-[1.8] text-[#5F6368] md:text-xl"
              >
                From a modest tobacco manufacturing unit established in Hyderabad
                in 1980 to one of South India&apos;s diversified business groups,
                Red Rose Group continues to grow through entrepreneurship,
                innovation and customer trust.
              </motion.p>
            </div>

            <div className="lg:col-span-5">
              <div className="grid gap-8 border-t border-[#E8E0D6] pt-8 sm:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.3 + index * 0.08,
                      ease,
                    }}
                  >
                    <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3vw,2.35rem)] text-[#1D1D1D]">
                      {stat.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
