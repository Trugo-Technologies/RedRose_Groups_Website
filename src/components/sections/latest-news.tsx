"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesColumn,
  GraduationCap,
  HandHeart,
  Heart,
  HeartPulse,
  Leaf,
  PersonStanding,
  Quote,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { news, newsFocusAreas, newsImpactStats } from "@/lib/data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const storyIconMap: Record<string, LucideIcon> = {
  Heart,
  GraduationCap,
  Users,
};

const focusIconMap: Record<string, LucideIcon> = {
  BookOpen,
  HeartPulse,
  Users,
  Leaf,
  PersonStanding,
  ChartNoAxesColumn,
  Utensils,
};

export function LatestNews() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="news"
      className="section-space relative overflow-hidden bg-[#FAF7F2]"
      aria-labelledby="news-heading"
    >
      <div className="container-site relative">
        <div className="container-content">
          {/* Header */}
          <div className="mb-10 grid gap-8 lg:mb-12 lg:grid-cols-12 lg:items-start lg:gap-10">
            <FadeIn className="lg:col-span-6">
              <p
                className="text-sm font-semibold tracking-[0.22em] uppercase"
                style={{ color: RED }}
              >
                News & CSR
              </p>
              <h2
                id="news-heading"
                className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] text-[#1D1D1D]"
              >
                Stories from
                <br />
                <span style={{ color: RED }}>Across the Group</span>
              </h2>
              <p className="mt-5 max-w-md text-[1.05rem] leading-[1.7] text-[#5F6368]">
                Community programmes, CSR initiatives, and updates that reflect
                our commitment to people and purpose.
              </p>
            </FadeIn>

            <FadeIn delay={0.08} className="lg:col-span-6">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-end xl:flex-row xl:items-center">
                <div className="flex items-center gap-4 sm:gap-5">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border bg-white shadow-[0_8px_24px_rgba(40,24,16,0.06)]"
                    style={{ borderColor: "rgba(165,30,34,0.2)" }}
                  >
                    <HandHeart
                      className="h-6 w-6"
                      style={{ color: RED }}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </div>
                  <div className="flex divide-x divide-[#E8E0D6]">
                    {newsImpactStats.map((stat) => (
                      <div key={stat.label} className="px-4 first:pl-0 last:pr-0 sm:px-5">
                        <p
                          className="font-[family-name:var(--font-playfair)] text-2xl md:text-[1.75rem]"
                          style={{ color: RED }}
                        >
                          {stat.value}
                        </p>
                        <p className="mt-0.5 text-[0.65rem] font-medium tracking-[0.08em] text-[#5F6368] uppercase">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/news"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                  style={{ borderColor: RED, color: RED }}
                >
                  View All Stories
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Story cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {news.map((article, index) => {
              const Icon = storyIconMap[article.icon] ?? Heart;
              const number = String(index + 1).padStart(2, "0");

              return (
                <FadeIn key={article.title} delay={index * 0.06}>
                  <article
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#E8E0D6] bg-white",
                      "shadow-[0_10px_30px_rgba(40,24,16,0.04)] transition duration-300 ease-out",
                      "hover:-translate-y-1.5 hover:shadow-[0_18px_42px_rgba(40,24,16,0.09)]"
                    )}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>

                    <div className="relative flex flex-1 flex-col px-6 pt-8 pb-6">
                      <div
                        className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E0D6] bg-white shadow-[0_8px_20px_rgba(40,24,16,0.08)]"
                      >
                        <Icon
                          className="h-5 w-5"
                          style={{ color: RED }}
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      </div>

                      <span
                        aria-hidden
                        className="pointer-events-none absolute right-4 bottom-3 font-[family-name:var(--font-playfair)] text-[5.5rem] leading-none text-[#EDE6DC] select-none"
                      >
                        {number}
                      </span>

                      <p
                        className="relative text-[0.7rem] font-semibold tracking-[0.16em] uppercase"
                        style={{ color: RED }}
                      >
                        {article.category}
                      </p>
                      <h3 className="relative mt-3 font-[family-name:var(--font-playfair)] text-[1.35rem] leading-snug text-[#1D1D1D] text-balance">
                        {article.title}
                      </h3>
                      <p className="relative mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[#5F6368]">
                        {article.excerpt}
                      </p>
                      <Link
                        href={article.href}
                        className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition group-hover:gap-2.5"
                        style={{ color: RED }}
                      >
                        Read More
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>

          {/* Quote + focus areas */}
          <FadeIn delay={0.12} className="mt-8 md:mt-10">
            <div className="overflow-hidden rounded-[1.5rem] border border-[#E8E0D6] bg-[#F3EFE8]">
              <div className="grid lg:grid-cols-12">
                <div
                  className="flex items-center gap-4 px-6 py-7 text-white lg:col-span-4 lg:px-8"
                  style={{ backgroundColor: RED }}
                >
                  <Quote
                    className="h-8 w-8 shrink-0 text-white/40"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <p className="font-[family-name:var(--font-playfair)] text-lg leading-snug md:text-xl">
                    Small actions today create a better tomorrow for all.
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <ul className="grid grid-cols-2 gap-y-6 px-5 py-7 sm:grid-cols-4 sm:px-6 md:grid-cols-7 md:gap-2 md:px-4 lg:py-8">
                    {newsFocusAreas.map((area, index) => {
                      const Icon = focusIconMap[area.icon] ?? Users;
                      return (
                        <motion.li
                          key={area.label}
                          initial={
                            reduceMotion ? false : { opacity: 0, y: 12 }
                          }
                          whileInView={
                            reduceMotion ? undefined : { opacity: 1, y: 0 }
                          }
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.45,
                            delay: index * 0.04,
                            ease,
                          }}
                          className="flex flex-col items-center gap-2 text-center"
                        >
                          <Icon
                            className="h-5 w-5"
                            style={{ color: RED }}
                            strokeWidth={1.5}
                            aria-hidden
                          />
                          <span className="text-[0.65rem] leading-tight font-medium text-[#1D1D1D] sm:text-[0.7rem]">
                            {area.label}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
