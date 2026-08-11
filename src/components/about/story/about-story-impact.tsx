"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { aboutCharitableTrust } from "@/lib/about-data";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutStoryImpact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-[#F3EFE8]"
      aria-labelledby="about-impact-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="lg:col-span-6">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] shadow-[0_20px_50px_rgba(40,24,16,0.12)] md:aspect-[5/6]">
                <Image
                  src={aboutCharitableTrust.image}
                  alt="RR Charitable Trust community work"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <p className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                    {aboutCharitableTrust.eyebrow}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-playfair)] text-2xl text-white md:text-3xl">
                    Building dignity through opportunity
                  </p>
                </div>
              </div>
            </FadeIn>

            <div className="lg:col-span-6">
              <FadeIn>
                <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
                  {aboutCharitableTrust.eyebrow}
                </p>
                <h2
                  id="about-impact-heading"
                  className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.25rem)] leading-[1.08] text-[#1E1E1E]"
                >
                  {aboutCharitableTrust.title}
                </h2>
                <p className="mt-6 text-lg leading-[1.75] text-[#6B7280]">
                  {aboutCharitableTrust.paragraphs[0]}
                </p>
                <p className="mt-4 leading-[1.75] text-[#6B7280]">
                  {aboutCharitableTrust.paragraphs[2]}
                </p>
              </FadeIn>

              <div className="mt-10 grid grid-cols-2 gap-4">
                {aboutCharitableTrust.metrics.map((metric, index) => (
                  <motion.article
                    key={metric.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.07,
                      ease,
                    }}
                    className="rounded-[1.25rem] border border-[#E8E0D6] bg-white p-5 shadow-[0_10px_30px_rgba(40,24,16,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(40,24,16,0.08)]"
                  >
                    <p className="font-[family-name:var(--font-playfair)] text-2xl text-primary">
                      {metric.display}
                    </p>
                    <p className="mt-2 text-xs font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                      {metric.label}
                    </p>
                  </motion.article>
                ))}
              </div>

              <FadeIn delay={0.15} className="mt-8 flex flex-wrap gap-2">
                {aboutCharitableTrust.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="rounded-full border border-[#E8E0D6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1E1E1E]"
                  >
                    {pillar}
                  </span>
                ))}
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
