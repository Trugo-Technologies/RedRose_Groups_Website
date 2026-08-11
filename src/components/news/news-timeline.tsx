"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { newsTimeline } from "@/lib/news-data";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

export function NewsTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-white"
      aria-labelledby="news-timeline-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mb-12 max-w-2xl md:mb-16">
            <p
              className="text-sm font-semibold tracking-[0.22em] uppercase"
              style={{ color: RED }}
            >
              Timeline of Events
            </p>
            <h2
              id="news-timeline-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-[#1D1D1D]"
            >
              Milestones that shaped the year
            </h2>
          </FadeIn>

          <div className="relative">
            <motion.div
              aria-hidden
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={reduceMotion ? undefined : { scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.2, ease }}
              className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top md:left-1/2 md:-translate-x-px"
              style={{
                background: `linear-gradient(180deg, ${RED}, rgba(165,30,34,0.2), transparent)`,
              }}
            />

            <ol className="space-y-14">
              {newsTimeline.map((group, groupIndex) => (
                <li key={group.year} className="relative">
                  <div className="mb-6 ml-12 md:ml-0 md:flex md:justify-center">
                    <span
                      className="inline-flex rounded-full px-5 py-2 text-sm font-semibold tracking-[0.14em] text-white uppercase"
                      style={{ backgroundColor: RED }}
                    >
                      {group.year}
                    </span>
                  </div>
                  <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
                    {group.events.map((event, index) => {
                      const isLeft = index % 2 === 0;
                      return (
                        <motion.li
                          key={event}
                          initial={
                            reduceMotion ? false : { opacity: 0, y: 16 }
                          }
                          whileInView={
                            reduceMotion ? undefined : { opacity: 1, y: 0 }
                          }
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.5,
                            delay: groupIndex * 0.1 + index * 0.05,
                            ease,
                          }}
                          className={`ml-12 rounded-[1.15rem] border border-[#E8D5CE] bg-[#F9F6F1] px-5 py-4 shadow-[0_8px_24px_rgba(40,24,16,0.04)] md:ml-0 ${
                            isLeft ? "md:mr-10 md:text-right" : "md:ml-10"
                          }`}
                        >
                          <p className="font-[family-name:var(--font-playfair)] text-lg text-[#1D1D1D]">
                            {event}
                          </p>
                        </motion.li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
