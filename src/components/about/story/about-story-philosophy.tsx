"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { aboutLeadershipPhilosophy } from "@/lib/about-data";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutStoryPhilosophy() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[#12080a] py-24 text-white md:py-32"
      aria-labelledby="about-philosophy-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(142,28,36,0.28),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(201,162,39,0.1),transparent_45%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="container-site relative z-10">
        <div className="container-content mx-auto max-w-4xl text-center">
          <FadeIn>
            <p className="text-sm font-semibold tracking-[0.22em] text-[#C9A227] uppercase">
              Leadership Philosophy
            </p>
          </FadeIn>

          <motion.blockquote
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease }}
            className="mt-10"
          >
            <p
              id="about-philosophy-heading"
              className="font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,4vw,3rem)] leading-[1.35] text-balance"
            >
              <span className="text-[#C9A227]/70" aria-hidden>
                “
              </span>
              {aboutLeadershipPhilosophy.quote}
              <span className="text-[#C9A227]/70" aria-hidden>
                ”
              </span>
            </p>
          </motion.blockquote>

          <FadeIn delay={0.15} className="mt-10">
            <p className="font-semibold tracking-wide text-white">
              {aboutLeadershipPhilosophy.attribution}
            </p>
            <p className="mt-1 text-sm text-white/55">
              {aboutLeadershipPhilosophy.role}
            </p>
          </FadeIn>

          <FadeIn delay={0.22}>
            <div className="mx-auto mt-12 max-w-2xl border-t border-white/15 pt-10">
              <p className="text-lg leading-[1.75] text-white/70">
                {aboutLeadershipPhilosophy.philosophy}
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
