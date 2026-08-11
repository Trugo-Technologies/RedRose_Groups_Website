"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "@/components/ui/fade-in";
import { newsFeaturedStory } from "@/lib/news-data";

const RED = "#A51E22";

export function NewsFeaturedStory() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ["0%", "0%"] : ["-6%", "6%"]
  );

  return (
    <section
      ref={ref}
      className="bg-white pb-16 md:pb-24"
      aria-labelledby="featured-story-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn>
            <article className="group relative overflow-hidden rounded-[1.5rem] shadow-[0_20px_50px_rgba(40,24,16,0.12)]">
              <div className="relative aspect-[16/10] md:aspect-[21/9]">
                <motion.div className="absolute inset-0" style={{ y }}>
                  <Image
                    src={newsFeaturedStory.image}
                    alt={newsFeaturedStory.title}
                    fill
                    className="object-cover scale-110"
                    sizes="100vw"
                    priority
                  />
                </motion.div>
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,5,6,0.78)_0%,rgba(10,5,6,0.45)_55%,rgba(10,5,6,0.2)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(10,5,6,0.7)_100%)]" />
              </div>

              <div className="absolute inset-0 flex items-end p-7 md:p-12 lg:p-14">
                <div className="max-w-2xl">
                  <p
                    className="text-sm font-semibold tracking-[0.2em] uppercase"
                    style={{ color: "#E8D48A" }}
                  >
                    {newsFeaturedStory.category}
                  </p>
                  <h2
                    id="featured-story-heading"
                    className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.1] text-white"
                  >
                    {newsFeaturedStory.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                    {newsFeaturedStory.excerpt}
                  </p>
                  <Link
                    href={newsFeaturedStory.href}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:gap-3"
                  >
                    Read Full Story
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
