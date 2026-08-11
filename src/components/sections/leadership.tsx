"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { leadership } from "@/lib/data";
import { cn } from "@/lib/utils";

const imageEase = [0.22, 1, 0.36, 1] as const;

export function Leadership() {
  const directors = leadership.filter((person) => person.role !== "Chairman");
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="leadership"
      className="section-space relative overflow-x-clip bg-[#FFFCFA]"
      aria-labelledby="leadership-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(142,28,36,0.04),transparent_50%)]"
      />

      <div className="container-site relative">
        <div className="container-content">
          <div className="mb-10 md:mb-12">
            <SectionHeader
              titleId="leadership-heading"
              eyebrow="Board of Directors"
              title="Guiding the Group Forward"
              description="Experienced directors shaping strategy, quality, and long-term growth across Red Rose Group."
              className="mb-0"
            />
          </div>

          <FadeIn>
            <div
              className="relative px-12 sm:px-14 md:px-16"
              onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
              onMouseLeave={() => swiperRef.current?.autoplay?.start()}
            >
              <button
                type="button"
                aria-label="Previous director"
                onClick={() => swiperRef.current?.slidePrev()}
                className="absolute top-1/2 left-0 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8E0D6] bg-[#FFFCFA] text-text-primary shadow-[var(--shadow-lift)] transition duration-300 hover:border-primary/35 hover:text-primary md:h-14 md:w-14"
              >
                <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                aria-label="Next director"
                onClick={() => swiperRef.current?.slideNext()}
                className="absolute top-1/2 right-0 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8E0D6] bg-[#FFFCFA] text-text-primary shadow-[var(--shadow-lift)] transition duration-300 hover:border-primary/35 hover:text-primary md:h-14 md:w-14"
              >
                <ChevronRight className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
              </button>
              <Swiper
                modules={[Autoplay, Pagination, A11y]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                  // Ensure autoplay starts after mount
                  swiper.autoplay?.start();
                }}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                loop
                centeredSlides
                grabCursor
                speed={800}
                spaceBetween={20}
                slidesPerView={1.04}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{
                  clickable: true,
                  el: ".director-pagination",
                  renderBullet: (index, className) =>
                    `<button type="button" class="${className} director-bullet" aria-label="Go to director ${index + 1}"></button>`,
                }}
                breakpoints={{
                  640: { slidesPerView: 1.08, spaceBetween: 24 },
                  1024: { slidesPerView: 1.14, spaceBetween: 28 },
                  1280: { slidesPerView: 1.18, spaceBetween: 32 },
                }}
                a11y={{
                  enabled: true,
                  prevSlideMessage: "Previous director",
                  nextSlideMessage: "Next director",
                }}
                className="!overflow-visible"
              >
                {directors.map((person, index) => (
                  <SwiperSlide key={person.name} className="!h-auto">
                    {({ isActive }) => (
                      <article
                        className={cn(
                          "relative grid overflow-hidden rounded-[1.35rem] border border-[#E8E0D6] bg-[#FAF7F2] transition-all duration-700 ease-out md:grid-cols-12",
                          isActive
                            ? "scale-100 opacity-100 shadow-[var(--shadow-lift)]"
                            : "scale-[0.92] opacity-[0.22] shadow-none"
                        )}
                      >
                        <div className="relative aspect-[4/5] overflow-hidden md:col-span-5 md:aspect-auto md:min-h-[28rem] lg:min-h-[32rem]">
                          <motion.div
                            className="absolute inset-0"
                            initial={false}
                            animate={
                              isActive
                                ? { scale: [1.18, 1.04], opacity: 1 }
                                : { scale: 1.22, opacity: 0.5 }
                            }
                            transition={
                              isActive
                                ? {
                                    scale: {
                                      duration: 4.6,
                                      ease: imageEase,
                                    },
                                    opacity: { duration: 0.7, ease: imageEase },
                                  }
                                : {
                                    scale: { duration: 0.85, ease: imageEase },
                                    opacity: {
                                      duration: 0.55,
                                      ease: imageEase,
                                    },
                                  }
                            }
                          >
                            <Image
                              src={person.image}
                              alt={`Portrait of ${person.name}`}
                              fill
                              className="object-cover object-top [filter:brightness(1.03)_contrast(1.04)]"
                              sizes="(max-width: 768px) 90vw, 40vw"
                              priority={index === 0}
                            />
                          </motion.div>
                          <div className="absolute inset-0 bg-gradient-to-t from-[#12080a]/35 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#FAF7F2]/10" />
                        </div>

                        <motion.div
                          className="relative flex flex-col justify-center px-6 py-8 sm:px-8 md:col-span-7 md:px-10 lg:px-12 lg:py-12"
                          initial={false}
                          animate={
                            isActive
                              ? { opacity: 1, y: 0 }
                              : { opacity: 0.15, y: 12 }
                          }
                          transition={{ duration: 0.65, ease: imageEase }}
                        >
                          <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-primary uppercase">
                            Director
                          </p>
                          <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.15] text-text-primary">
                            {person.name}
                          </h3>
                          <p className="mt-2 text-sm font-medium tracking-[0.04em] text-text-secondary">
                            {person.role}, Red Rose Group of Companies
                          </p>
                          <div className="mt-6 max-w-md border-l-2 border-primary/35 pl-5">
                            <p className="text-[1.02rem] leading-[1.75] text-text-secondary">
                              {person.statement}
                            </p>
                          </div>
                          <p className="mt-8 text-xs tracking-[0.14em] text-text-secondary/70 uppercase">
                            {String(index + 1).padStart(2, "0")} —{" "}
                            {String(directors.length).padStart(2, "0")}
                          </p>
                        </motion.div>
                      </article>
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="director-pagination mt-8 flex items-center justify-center gap-3.5" />

              <p className="sr-only" aria-live="polite">
                Showing {directors[activeIndex]?.name}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="mt-14 md:mt-16">
            <p className="mx-auto max-w-2xl text-center font-[family-name:var(--font-playfair)] text-[clamp(1.1rem,2vw,1.35rem)] leading-snug text-balance text-text-primary">
              Our leadership combines decades of industry expertise with a
              shared commitment to quality, innovation, and sustainable growth.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
