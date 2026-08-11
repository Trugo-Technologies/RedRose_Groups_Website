"use client";

import {
  Building2,
  Calendar,
  Factory,
  Heart,
  HeartPulse,
  Mic,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { newsCategories } from "@/lib/news-data";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const iconMap: Record<string, LucideIcon> = {
  Heart,
  Users,
  Mic,
  TrendingUp,
  HeartPulse,
  Building2,
  Factory,
  Calendar,
};

export function NewsCategories() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space bg-gradient-to-b from-white to-[#F9F1EE]"
      aria-labelledby="news-categories-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mb-10 md:mb-12">
            <p
              className="text-sm font-semibold tracking-[0.22em] uppercase"
              style={{ color: RED }}
            >
              Browse by Category
            </p>
            <h2
              id="news-categories-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-[#1D1D1D]"
            >
              Find stories that matter to you
            </h2>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {newsCategories.map((category, index) => {
              const Icon = iconMap[category.icon] ?? Heart;
              return (
                <motion.a
                  key={category.name}
                  href="#latest-stories"
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={
                    reduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.04,
                    ease,
                  }}
                  whileHover={reduceMotion ? undefined : { scale: 1.03, y: -4 }}
                  className="group flex items-center gap-4 rounded-[1.25rem] border border-[#E8D5CE] bg-white p-5 shadow-[0_8px_24px_rgba(40,24,16,0.04)] transition duration-300 hover:border-[#A51E22]/30 hover:bg-[#FFF8F6] hover:shadow-[0_14px_32px_rgba(165,30,34,0.1)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#A51E22]/06 text-[#A51E22] transition duration-300 group-hover:bg-[#A51E22] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block font-medium text-[#1D1D1D]">
                      {category.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-[#6B7280]">
                      {category.count} articles
                    </span>
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
