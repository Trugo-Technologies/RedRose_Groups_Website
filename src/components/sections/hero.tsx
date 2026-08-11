"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { Button } from "@/components/ui/button";
import { assets, heroSlides } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const swiperRef = useRef<SwiperType | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = heroSlides[activeIndex] ?? heroSlides[0];

  useEffect(() => {
    if (reduceMotion) return;

    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeIndex) {
        video.currentTime = 0;
        void video.play().catch(() => {
          /* Autoplay may be blocked; muted + playsInline usually succeeds */
        });
      } else {
        video.pause();
      }
    });
  }, [activeIndex, reduceMotion]);

  return (
    <section
      id="home"
      className="relative flex h-svh min-h-svh items-end overflow-hidden"
      aria-label="Hero"
    >
      <div className="absolute inset-0">
        {reduceMotion ? (
          <Image
            src={assets.hero}
            alt="Red Rose Group of Companies"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <Swiper
            modules={[EffectFade, Pagination, A11y]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={900}
            rewind
            allowTouchMove
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            pagination={{
              clickable: true,
              el: ".hero-video-pagination",
              renderBullet: (index, className) =>
                `<button type="button" class="${className} hero-video-bullet" aria-label="Go to video ${index + 1}"></button>`,
            }}
            a11y={{
              enabled: true,
              prevSlideMessage: "Previous video",
              nextSlideMessage: "Next video",
            }}
            className="absolute inset-0 h-full w-full"
          >
            {heroSlides.map((slide, index) => (
              <SwiperSlide key={slide.src} className="!h-full">
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  className="h-full w-full object-cover brightness-[0.88]"
                  src={slide.src}
                  muted
                  playsInline
                  preload={index === 0 ? "auto" : "metadata"}
                  aria-label={slide.title}
                  onEnded={() => swiperRef.current?.slideNext()}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        {/* Left-weighted scrim: darken copy area only; video stays clear on the right */}
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(10,5,6,0.72)_0%,rgba(10,5,6,0.38)_38%,rgba(10,5,6,0)_58%)]" />
      </div>

      {!reduceMotion && heroSlides.length > 1 ? (
        <>
          <button
            type="button"
            aria-label="Previous video"
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white/85 backdrop-blur-sm transition hover:border-white/45 hover:bg-black/40 hover:text-white md:left-5 md:h-12 md:w-12"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label="Next video"
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white/85 backdrop-blur-sm transition hover:border-white/45 hover:bg-black/40 hover:text-white md:right-5 md:h-12 md:w-12"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </>
      ) : null}

      <div className="container-site relative z-10 w-full pb-24 pt-28 md:pb-28 md:pt-32">
        <div className="container-content">
          <div className="min-h-[13.5rem] md:min-h-[15rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.src}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-4 text-sm font-semibold tracking-[0.22em] text-[#E8D48A] uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">
                  {activeSlide.eyebrow}
                </p>
                <h1 className="max-w-4xl font-[family-name:var(--font-playfair)] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] text-white text-balance [text-shadow:0_1px_2px_rgba(0,0,0,0.4),0_2px_10px_rgba(0,0,0,0.22)]">
                  {activeSlide.title}
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-[1.65] text-white/78 md:text-xl [text-shadow:0_1px_2px_rgba(0,0,0,0.35),0_2px_8px_rgba(0,0,0,0.2)]">
                  {activeSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg" variant="secondary">
              <Link href="/companies">Explore Our Companies</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </div>

      {!reduceMotion && heroSlides.length > 1 ? (
        <div
          className={cn(
            "hero-video-pagination absolute bottom-16 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2",
            "[&_.hero-video-bullet]:h-1.5 [&_.hero-video-bullet]:w-1.5 [&_.hero-video-bullet]:rounded-full",
            "[&_.hero-video-bullet]:bg-white/35 [&_.hero-video-bullet]:transition-all",
            "[&_.swiper-pagination-bullet-active]:w-6 [&_.swiper-pagination-bullet-active]:bg-white"
          )}
        />
      ) : null}

      <a
        href="#our-impact"
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/65 transition hover:text-white"
        aria-label="Scroll to our impact"
      >
        <span className="text-[0.6rem] tracking-[0.2em] uppercase">Scroll</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5" strokeWidth={1.75} />
        </motion.span>
      </a>
    </section>
  );
}
