"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export function CompaniesHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[68vh] items-end overflow-hidden md:min-h-[78vh]">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80"
          alt="Corporate campus representing RR Group companies"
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
              <li className="text-secondary">Our Companies</li>
            </ol>
          </motion.nav>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="max-w-4xl font-[family-name:var(--font-playfair)] text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.05] text-white"
          >
            Our Companies
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-5 max-w-2xl text-lg text-white/75 md:text-xl"
          >
            Building Excellence Across Multiple Industries Since 1980.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
