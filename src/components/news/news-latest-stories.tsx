"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { newsLatestStories } from "@/lib/news-data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

export function NewsLatestStories() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="latest-stories"
      className="section-space scroll-mt-28 bg-[#F5EEE8]"
      aria-labelledby="latest-stories-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mb-10 md:mb-14">
            <p
              className="text-sm font-semibold tracking-[0.22em] uppercase"
              style={{ color: RED }}
            >
              Latest Stories
            </p>
            <h2
              id="latest-stories-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-[#1D1D1D]"
            >
              What we&apos;re writing about
            </h2>
          </FadeIn>

          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 lg:gap-7">
            {newsLatestStories.map((story, index) => (
              <motion.article
                key={story.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index, 5) * 0.05,
                  ease,
                }}
                className="group mb-6 break-inside-avoid overflow-hidden rounded-[1.35rem] border border-[#E8E0D6] bg-white shadow-[0_10px_30px_rgba(40,24,16,0.04)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_42px_rgba(40,24,16,0.1)] lg:mb-7"
              >
                <div
                  className={cn(
                    "relative overflow-hidden",
                    story.size === "large" && "aspect-[16/11]",
                    story.size === "medium" && "aspect-[16/12]",
                    story.size === "small" && "aspect-[16/10]"
                  )}
                >
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.05]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-center gap-3 text-[0.7rem]">
                    <span
                      className="font-semibold tracking-[0.14em] uppercase"
                      style={{ color: RED }}
                    >
                      {story.category}
                    </span>
                    <span className="text-[#9CA3AF]">·</span>
                    <time className="text-[#6B7280]">{story.date}</time>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-xl leading-snug text-[#1D1D1D] md:text-[1.35rem]">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
                    {story.excerpt}
                  </p>
                  <Link
                    href={story.href}
                    {...(story.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition group-hover:gap-2.5"
                    style={{ color: RED }}
                  >
                    Read Story
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
