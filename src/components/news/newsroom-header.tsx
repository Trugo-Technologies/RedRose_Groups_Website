"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { newsroomStats } from "@/lib/news-data";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

export function NewsroomHeader() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#F9F6F1] via-[#F9F6F1] to-[#F0E4DE] pt-32 pb-16 md:pt-44 md:pb-24"
      aria-labelledby="newsroom-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#A51E22]/[0.06] blur-3xl"
      />
      <motion.div
        aria-hidden
        initial={reduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.1 }}
        className="absolute top-36 bottom-20 left-[max(1.25rem,calc((100%-75rem)/2+1.25rem))] hidden w-px origin-top md:block lg:left-[max(2rem,calc((100%-75rem)/2+2rem))]"
        style={{
          background: `linear-gradient(180deg, ${RED}, rgba(165,30,34,0.2), transparent)`,
        }}
      />

      <div className="container-site relative">
        <div className="container-content">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 md:pl-10">
              <motion.nav
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }}
                aria-label="Breadcrumb"
                className="mb-8 text-sm text-[#6B7280]"
              >
                <ol className="flex gap-2">
                  <li>
                    <Link href="/" className="hover:text-[#A51E22]">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li style={{ color: RED }}>News</li>
                </ol>
              </motion.nav>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease }}
                className="text-sm font-semibold tracking-[0.22em] uppercase"
                style={{ color: RED }}
              >
                Newsroom
              </motion.p>

              <motion.h1
                id="newsroom-heading"
                initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease }}
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.5rem,5.8vw,4.5rem)] leading-[1.05] text-[#1D1D1D] text-balance"
              >
                Stories Behind
                <br />
                The Red Rose Journey
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease }}
                className="mt-7 max-w-xl text-lg leading-[1.75] text-[#5F6368]"
              >
                Discover company news, CSR initiatives, business milestones,
                leadership insights, and stories that showcase the people and
                purpose behind Red Rose Group.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease }}
                className="mt-9 flex flex-wrap gap-3"
              >
                <Button
                  asChild
                  size="lg"
                  className="rounded-full text-white"
                  style={{ backgroundColor: RED }}
                >
                  <a href="#latest-stories">Explore Stories</a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline-dark"
                  className="rounded-full border-[#A51E22] text-[#A51E22] hover:bg-[#A51E22] hover:text-white"
                >
                  <a href="#csr-impact">CSR Initiatives</a>
                </Button>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-[#E8E0D6] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                {newsroomStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.28 + index * 0.07,
                      ease,
                    }}
                  >
                    <p className="font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3vw,2.5rem)] text-[#1D1D1D]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[0.65rem] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                      {stat.label}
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
