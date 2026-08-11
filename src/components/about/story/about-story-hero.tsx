"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { aboutPageHero } from "@/lib/about-data";
import { assets } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutStoryHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-svh items-end overflow-hidden"
      aria-label="About hero"
    >
      <div className="absolute inset-0">
        {!reduceMotion ? (
          <video
            className="absolute inset-0 h-full w-full object-cover brightness-[0.88]"
            src={assets.heroVideos[0]}
            muted
            playsInline
            autoPlay
            loop
            poster={aboutPageHero.image}
            aria-hidden
          />
        ) : (
          <Image
            src={aboutPageHero.image}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,5,6,0.75)_0%,rgba(10,5,6,0.4)_55%,rgba(10,5,6,0.2)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,5,6,0.35)_0%,transparent_40%,rgba(10,5,6,0.88)_100%)]" />
      </div>

      <div className="container-site relative z-10 w-full pb-24 pt-36 md:pb-28 md:pt-44">
        <div className="container-content max-w-4xl">
          <motion.nav
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            aria-label="Breadcrumb"
            className="mb-8 text-sm text-white/65"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-[#C9A227]">About Us</li>
            </ol>
          </motion.nav>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease }}
            className="text-sm font-semibold tracking-[0.22em] text-[#C9A227] uppercase"
          >
            Our Story
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease }}
            className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] text-white text-balance"
          >
            Heritage built on trust.
            <br />
            Growth guided by purpose.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease }}
            className="mt-6 max-w-xl text-lg leading-[1.7] text-white/75"
          >
            {aboutPageHero.subtitle}
          </motion.p>
        </div>
      </div>

      <a
        href="#about-overview"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/60 transition hover:text-white"
        aria-label="Scroll to company overview"
      >
        <span className="text-[0.6rem] tracking-[0.2em] uppercase">Scroll</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5" strokeWidth={1.75} />
        </motion.span>
      </a>
    </section>
  );
}
