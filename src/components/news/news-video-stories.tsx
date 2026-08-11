"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { newsVideoStories } from "@/lib/news-data";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

export function NewsVideoStories() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space overflow-hidden bg-[#EDE4DA]"
      aria-labelledby="video-stories-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mb-10 md:mb-12">
            <p
              className="text-sm font-semibold tracking-[0.22em] uppercase"
              style={{ color: RED }}
            >
              Video Stories
            </p>
            <h2
              id="video-stories-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-[#1D1D1D]"
            >
              Watch Our Journey
            </h2>
          </FadeIn>
        </div>
      </div>

      <div className="container-site">
        <div className="container-content">
          <div className="-mx-1 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {newsVideoStories.map((video, index) => (
              <motion.article
                key={video.title}
                initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, x: 0 }
                }
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease,
                }}
                className="group relative w-[280px] shrink-0 overflow-hidden rounded-[1.35rem] sm:w-[320px]"
              >
                <div className="relative aspect-[16/11]">
                  <Image
                    src={video.image}
                    alt={video.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes="320px"
                  />
                  <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/45" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#A51E22] shadow-lg transition group-hover:scale-105">
                      <Play className="h-5 w-5 fill-current" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-[family-name:var(--font-playfair)] text-lg text-white">
                      {video.title}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
