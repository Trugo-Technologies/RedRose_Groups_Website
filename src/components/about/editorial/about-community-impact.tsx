"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HeartPulse,
  Utensils,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { aboutCharitableTrust } from "@/lib/about-data";
import { assets } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const focusAreas: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Education",
    description: "Capacity building and learning pathways for underserved communities.",
    icon: BookOpen,
  },
  {
    title: "Healthcare",
    description: "Access to care and wellness support for families in need.",
    icon: HeartPulse,
  },
  {
    title: "Food Security",
    description: "Regular food distribution for hunger-needy families across Hyderabad.",
    icon: Utensils,
  },
  {
    title: "Community",
    description: "Welfare programmes that help people live with dignity and independence.",
    icon: Users,
  },
];

const impactStats = [
  { value: "12,000+", label: "Lives Touched" },
  { value: "150+", label: "Programmes" },
  { value: "4", label: "Focus Pillars" },
  { value: "Hyderabad", label: "Rooted In" },
] as const;

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    alt: "Community food distribution",
    label: "Food Distribution",
  },
  {
    src: assets.blog.education,
    alt: "Community education initiatives",
    label: "Education",
  },
  {
    src: assets.whoWeAre.communityImpact,
    alt: "Community impact work",
    label: "Welfare",
  },
] as const;

export function AboutCommunityImpact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="overflow-hidden bg-[#FFFCFA]"
      aria-labelledby="about-community-heading"
    >
      {/* Hero band */}
      <div className="relative section-space pb-12 md:pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-[#A51E22]/[0.05] blur-3xl"
        />

        <div className="container-site relative">
          <div className="container-content">
            <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
              <FadeIn className="lg:col-span-7">
                <p
                  className="text-sm font-semibold tracking-[0.22em] uppercase"
                  style={{ color: RED }}
                >
                  RR Charitable Trust
                </p>
                <h2
                  id="about-community-heading"
                  className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] text-[#1D1D1D]"
                >
                  Impact beyond business.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-[1.8] text-[#5F6368]">
                  {aboutCharitableTrust.paragraphs[0]}
                </p>
              </FadeIn>

              <FadeIn delay={0.1} className="lg:col-span-5">
                <p className="text-[1.05rem] leading-[1.8] text-[#5F6368]">
                  {aboutCharitableTrust.paragraphs[1]}
                </p>
              </FadeIn>
            </div>

            {/* Impact stats */}
            <FadeIn delay={0.12} className="mt-14 md:mt-16">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.35rem] border border-[#E8D5CE] bg-[#E8D5CE] sm:grid-cols-4">
                {impactStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white px-5 py-7 text-center md:py-8"
                  >
                    <p className="font-[family-name:var(--font-playfair)] text-[clamp(1.5rem,2.8vw,2rem)] text-[#A51E22]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs font-medium tracking-[0.1em] text-[#6B7280] uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Image gallery */}
      <div className="pb-12 md:pb-16">
        <div className="container-site">
          <div className="container-content">
            <div className="grid gap-4 md:grid-cols-12 md:gap-5">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease }}
                className="group relative aspect-[16/11] overflow-hidden rounded-[1.5rem] md:col-span-7 md:aspect-auto md:min-h-[380px]"
              >
                <Image
                  src={gallery[0].src}
                  alt={gallery[0].alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 58vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0809]/65 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#1D1D1D]">
                  {gallery[0].label}
                </span>
              </motion.div>

              <div className="grid gap-4 md:col-span-5 md:gap-5">
                {gallery.slice(1).map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.08 + index * 0.08,
                      ease,
                    }}
                    className="group relative aspect-[16/10] overflow-hidden rounded-[1.35rem]"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a0809]/55 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#1D1D1D]">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Focus areas + CTA */}
      <div className="border-t border-[#E8D5CE] bg-[#F5EEE8] py-16 md:py-20">
        <div className="container-site">
          <div className="container-content">
            <FadeIn className="mb-10 max-w-xl md:mb-12">
              <p
                className="text-sm font-semibold tracking-[0.22em] uppercase"
                style={{ color: RED }}
              >
                Focus Areas
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3.5vw,2.5rem)] text-[#1D1D1D]">
                Where purpose meets people
              </h3>
              <p className="mt-4 text-[1.05rem] leading-[1.75] text-[#5F6368]">
                {aboutCharitableTrust.paragraphs[2]}
              </p>
            </FadeIn>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {focusAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <motion.article
                    key={area.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.06,
                      ease,
                    }}
                    className="group rounded-[1.25rem] border border-[#E8D5CE] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(165,30,34,0.08)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#A51E22]/[0.07] text-[#A51E22] transition duration-300 group-hover:bg-[#A51E22] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <h4 className="mt-5 font-[family-name:var(--font-playfair)] text-xl text-[#1D1D1D]">
                      {area.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                      {area.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            <FadeIn delay={0.15} className="mt-12 text-center">
              <Link
                href="/companies#social-impact"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                style={{ backgroundColor: RED }}
              >
                Learn More About the Trust
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
