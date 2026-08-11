"use client";

import Image from "next/image";
import { Compass, Map, HeartHandshake, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { assets } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const pillars: {
  number: string;
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Vision",
    body: "Inclusive entrepreneurship transformed a modest manufacturing unit into a diversified Group — guided by quality and a commitment to the people we serve.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Journey",
    body: "Over 34 years, Red Rose Group ventured into new sectors and established multiple companies across South India, always rooted in Hyderabad.",
    icon: Map,
  },
  {
    number: "03",
    title: "Commitment",
    body: "Our aim is excellent, hassle-free, on-time service — delivered by skilled professionals working in sync. We invite you to be part of this journey.",
    icon: HeartHandshake,
  },
];

export function AboutFoundersDesk() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="founders-desk"
      className="scroll-mt-28 overflow-hidden bg-[#F9F6F1]"
      aria-labelledby="founders-desk-heading"
    >
      {/* Chairman editorial */}
      <div className="relative section-space">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 h-[28rem] w-[28rem] rounded-full bg-[#A51E22]/[0.04] blur-3xl"
        />

        <div className="container-site relative">
          <div className="container-content">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">
              {/* Portrait */}
              <motion.div
                className="relative lg:col-span-5"
                initial={
                  reduceMotion ? false : { opacity: 0, y: 36, scale: 0.97 }
                }
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
                }
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease }}
              >
                <div className="relative mx-auto max-w-md lg:mx-0 lg:max-w-none">
                  {/* Decorative frame accents */}
                  <div
                    aria-hidden
                    className="absolute -inset-3 rounded-[1.75rem] border border-[#A51E22]/15"
                  />
                  <div
                    aria-hidden
                    className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-[#A51E22]/[0.08]"
                  />

                  <div className="group relative overflow-hidden rounded-[1.5rem] shadow-[0_24px_60px_rgba(40,24,16,0.14)]">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={assets.chairman}
                        alt="Syed Hameed Uddin, Chairman"
                        fill
                        className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 80vw, 40vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0809]/70 via-transparent to-transparent" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                      <span
                        className="inline-flex rounded-full px-3 py-1 text-[0.65rem] font-semibold tracking-[0.16em] text-white uppercase"
                        style={{ backgroundColor: RED }}
                      >
                        Since 1980
                      </span>
                      <p className="mt-3 font-[family-name:var(--font-playfair)] text-2xl text-white md:text-[1.75rem]">
                        Syed Hameed Uddin
                      </p>
                      <p className="mt-1 text-sm text-white/70">
                        Chairman, Red Rose Group of Companies
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Message */}
              <div className="lg:col-span-7">
                <FadeIn>
                  <p
                    className="text-sm font-semibold tracking-[0.22em] uppercase"
                    style={{ color: RED }}
                  >
                    From the Chairman&apos;s Desk
                  </p>
                  <h2
                    id="founders-desk-heading"
                    className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.08] text-[#1D1D1D]"
                  >
                    Leadership rooted in purpose.
                  </h2>
                </FadeIn>

                <FadeIn delay={0.1} className="mt-10">
                  <blockquote className="relative border-l-[3px] border-[#A51E22] pl-6 md:pl-8">
                    <p className="font-[family-name:var(--font-playfair)] text-[clamp(1.25rem,2.6vw,1.7rem)] leading-[1.5] text-[#1D1D1D]">
                      Initially, a small tobacco sales and manufacturing company,
                      Red Rose Tobacco, has now attained a diversified profile.
                      Over the last 34 years, the Red Rose Group of Companies has
                      ventured into different sectors and established multiple
                      companies.
                    </p>
                  </blockquote>
                </FadeIn>

                <FadeIn delay={0.16} className="mt-8">
                  <p className="max-w-xl text-lg leading-[1.8] text-[#5F6368]">
                    Our main aim is to offer excellent services to the people.
                    Skilled professionals work in sync to deliver hassle-free,
                    on-time service — as we continue building trust, quality, and
                    excellence across every enterprise.
                  </p>
                </FadeIn>

                <FadeIn delay={0.22} className="mt-10">
                  <div className="flex flex-wrap items-center gap-6 border-t border-[#E8D5CE] pt-8">
                    <div>
                      <p className="font-[family-name:var(--font-playfair)] text-3xl text-[#1D1D1D]">
                        34+
                      </p>
                      <p className="mt-1 text-xs font-medium tracking-[0.12em] text-[#6B7280] uppercase">
                        Years of Leadership
                      </p>
                    </div>
                    <div className="h-10 w-px bg-[#E8D5CE]" aria-hidden />
                    <div>
                      <p className="font-[family-name:var(--font-playfair)] text-3xl text-[#1D1D1D]">
                        7+
                      </p>
                      <p className="mt-1 text-xs font-medium tracking-[0.12em] text-[#6B7280] uppercase">
                        Business Verticals
                      </p>
                    </div>
                    <div className="h-10 w-px bg-[#E8D5CE]" aria-hidden />
                    <div>
                      <p className="font-[family-name:var(--font-playfair)] text-3xl text-[#1D1D1D]">
                        1980
                      </p>
                      <p className="mt-1 text-xs font-medium tracking-[0.12em] text-[#6B7280] uppercase">
                        Founded in Hyderabad
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guiding Principles */}
      <div className="relative overflow-hidden border-t border-[#E8D5CE] bg-white pt-14 pb-20 md:pt-16 md:pb-28">
        <div className="container-site relative">
          <div className="container-content">
            <FadeIn className="mb-10 max-w-xl md:mb-14">
              <p
                className="text-sm font-semibold tracking-[0.22em] uppercase"
                style={{ color: RED }}
              >
                Guiding Principles
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight text-[#1D1D1D]">
                How the Group thinks, grows, and serves
              </h3>
            </FadeIn>

            <div className="grid gap-5 md:grid-cols-3 md:gap-6">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <motion.article
                    key={pillar.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.1,
                      ease,
                    }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-[#E8D5CE] bg-[#F9F6F1] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-[#A51E22]/25 hover:bg-white hover:shadow-[0_18px_40px_rgba(165,30,34,0.1)] md:p-8"
                  >
                    <span
                      aria-hidden
                      className="absolute top-0 left-0 h-[3px] w-0 bg-[#A51E22] transition-all duration-500 group-hover:w-full"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#A51E22]/[0.07] text-[#A51E22] transition duration-300 group-hover:bg-[#A51E22] group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <span className="font-[family-name:var(--font-playfair)] text-3xl leading-none text-[#E8D5CE] transition group-hover:text-[#A51E22]/25">
                        {pillar.number}
                      </span>
                    </div>

                    <h4 className="mt-7 font-[family-name:var(--font-playfair)] text-[1.65rem] text-[#1D1D1D]">
                      {pillar.title}
                    </h4>
                    <p className="mt-4 flex-1 text-[1.02rem] leading-[1.75] text-[#5F6368]">
                      {pillar.body}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
