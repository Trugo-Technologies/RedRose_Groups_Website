"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { assets } from "@/lib/data";

export function SignatureBand() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[58vh] items-center overflow-hidden py-20 md:min-h-[64vh] md:py-28"
      aria-labelledby="signature-heading"
    >
      <div className="absolute inset-0">
        <Image
          src={assets.whoWeAre.realEstateTower}
          alt=""
          fill
          className="object-cover scale-105"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-[#12080a]/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12080a]/85 via-[#12080a]/55 to-brand-deep/40" />
      </div>

      <div className="container-site relative z-10">
        <div className="container-content max-w-4xl">
          <FadeIn>
            <p className="text-sm font-semibold tracking-[0.22em] text-secondary uppercase">
              One Group. Seven Industries.
            </p>
          </FadeIn>

          <motion.h2
            id="signature-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            whileInView={
              reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
            }
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.05] text-white text-balance"
          >
            40+ Years of Building Trust
          </motion.h2>

          <FadeIn delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-[1.75] text-white/70">
              Building Businesses. Creating Lasting Value — across industries,
              communities, and generations.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
