"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { aboutPageHero } from "@/lib/about-data";

export function AboutHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[68vh] items-end overflow-hidden md:min-h-[78vh]">
      <div className="absolute inset-0">
        <Image
          src={aboutPageHero.image}
          alt="Red Rose Group corporate presence"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,5,6,0.2)_0%,rgba(10,5,6,0.25)_45%,rgba(10,5,6,0.3)_100%)]" />
      </div>

      <div className="container-site relative z-10 w-full pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="container-content">
          <motion.nav
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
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
              <li className="text-secondary">About Us</li>
            </ol>
          </motion.nav>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="max-w-4xl font-[family-name:var(--font-playfair)] text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.05] text-white"
          >
            {aboutPageHero.title}
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-5 max-w-2xl text-lg text-white/75 md:text-xl"
          >
            {aboutPageHero.subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
