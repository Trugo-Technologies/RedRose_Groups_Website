"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const eras = [
  {
    year: "1980",
    title: "A workshop in Hyderabad",
    description:
      "Red Rose Tobacco began as a modest manufacturing and sales unit — built on craftsmanship, trust, and the ambition to serve people well.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    tone: "cream" as const,
  },
  {
    year: "1990s",
    title: "Manufacturing finds its stride",
    description:
      "Quality and entrepreneurship deepened customer confidence. What started small began to earn a reputation across South India.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
    tone: "white" as const,
  },
  {
    year: "2000s",
    title: "The portfolio widens",
    description:
      "Consumer brands, real estate, and hospitality joined the Group — each venture held to the same standard of excellence.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
    tone: "blush" as const,
  },
  {
    year: "2010s",
    title: "Industries multiply",
    description:
      "Healthcare, lighting, FMCG, and charitable work expanded Red Rose into a true multi-sector enterprise.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80",
    tone: "white" as const,
  },
  {
    year: "Today",
    title: "A legacy still being written",
    description:
      "A diversified business group serving industries across India — still guided by the values that began in 1980.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    tone: "deep" as const,
  },
] as const;

const toneStyles = {
  cream: "bg-[#F9F6F1] text-[#1D1D1D]",
  white: "bg-white text-[#1D1D1D]",
  blush: "bg-[#F5EEE8] text-[#1D1D1D]",
  deep: "bg-[#2A1517] text-white",
} as const;

export function AboutDocumentaryJourney() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="about-journey-heading">
      {/* Intro */}
      <div className="bg-[#FFFCFA] pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="container-site">
          <div className="container-content">
            <FadeIn className="mx-auto max-w-3xl text-center">
              <p
                className="text-sm font-semibold tracking-[0.22em] uppercase"
                style={{ color: RED }}
              >
                Our Journey
              </p>
              <h2
                id="about-journey-heading"
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.08] text-[#1D1D1D]"
              >
                Growth, written in eras.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-[1.75] text-[#5F6368]">
                Four decades of building — from one workshop to a diversified
                Group. Each era left its mark.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Era spreads */}
      {eras.map((era, index) => {
        const imageLeft = index % 2 === 0;
        const isDeep = era.tone === "deep";

        return (
          <motion.article
            key={era.year}
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease }}
            className={cn("relative overflow-hidden", toneStyles[era.tone])}
          >
            <div className="container-site">
              <div className="container-content">
                <div
                  className={cn(
                    "grid items-center gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-20 lg:gap-16",
                    !imageLeft && "md:[direction:rtl] md:[&>*]:[direction:ltr]"
                  )}
                >
                  {/* Image */}
                  <div className="md:col-span-7">
                    <div className="group relative aspect-[16/11] overflow-hidden rounded-[1.5rem] shadow-[0_20px_50px_rgba(40,24,16,0.12)]">
                      <Image
                        src={era.image}
                        alt={era.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 55vw"
                        priority={index === 0}
                      />
                      <div
                        className={cn(
                          "absolute inset-0",
                          isDeep
                            ? "bg-gradient-to-tr from-[#2A1517]/30 to-transparent"
                            : "bg-gradient-to-tr from-black/10 to-transparent"
                        )}
                      />
                    </div>
                  </div>

                  {/* Copy */}
                  <div className="md:col-span-5">
                    <p
                      className={cn(
                        "font-[family-name:var(--font-playfair)] text-[clamp(3.5rem,8vw,5.5rem)] leading-none tracking-tight",
                        isDeep ? "text-white/15" : "text-[#A51E22]/15"
                      )}
                      aria-hidden
                    >
                      {era.year}
                    </p>
                    <p
                      className={cn(
                        "mt-[-1.5rem] text-sm font-semibold tracking-[0.2em] uppercase md:mt-[-2rem]",
                        isDeep ? "text-[#E8B4B6]" : ""
                      )}
                      style={isDeep ? undefined : { color: RED }}
                    >
                      {era.year}
                    </p>
                    <h3
                      className={cn(
                        "mt-4 font-[family-name:var(--font-playfair)] text-[clamp(1.65rem,3vw,2.25rem)] leading-tight",
                        isDeep ? "text-white" : "text-[#1D1D1D]"
                      )}
                    >
                      {era.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-5 text-[1.05rem] leading-[1.75]",
                        isDeep ? "text-white/70" : "text-[#5F6368]"
                      )}
                    >
                      {era.description}
                    </p>
                    <div
                      className="mt-8 h-px w-14"
                      style={{
                        backgroundColor: isDeep
                          ? "rgba(232,180,182,0.5)"
                          : `${RED}55`,
                      }}
                      aria-hidden
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
