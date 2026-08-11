"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { newsEmployeeSpotlight } from "@/lib/news-data";

const RED = "#A51E22";

export function NewsEmployeeSpotlight() {
  const person = newsEmployeeSpotlight;

  return (
    <section
      className="section-space relative overflow-hidden bg-gradient-to-br from-[#F8F0EE] via-[#F9F6F1] to-[#EFE6DC]"
      aria-labelledby="spotlight-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-[#A51E22]/[0.05] blur-3xl"
      />

      <div className="container-site relative">
        <div className="container-content">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="lg:col-span-5" y={32}>
              <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[1.5rem] shadow-[0_18px_48px_rgba(165,30,34,0.12)] lg:mx-0 lg:max-w-none">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 80vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1517]/40 via-transparent to-transparent" />
              </div>
            </FadeIn>

            <div className="lg:col-span-7">
              <FadeIn>
                <p
                  className="text-sm font-semibold tracking-[0.22em] uppercase"
                  style={{ color: RED }}
                >
                  Employee Spotlight
                </p>
                <h2
                  id="spotlight-heading"
                  className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-[#1D1D1D]"
                >
                  Faces Behind Red Rose
                </h2>
              </FadeIn>

              <FadeIn delay={0.1} className="mt-8">
                <blockquote className="rounded-r-[1.25rem] border-l-[3px] border-[#A51E22] bg-white/70 py-4 pl-6 pr-5 shadow-[0_8px_24px_rgba(40,24,16,0.04)]">
                  <p className="font-[family-name:var(--font-playfair)] text-[clamp(1.25rem,2.5vw,1.65rem)] leading-[1.45] text-[#1D1D1D]">
                    “{person.quote}”
                  </p>
                </blockquote>
              </FadeIn>

              <FadeIn delay={0.16} className="mt-8">
                <p className="font-semibold text-[#1D1D1D]">{person.name}</p>
                <p className="mt-1 text-sm text-[#6B7280]">{person.role}</p>
                <p className="mt-5 max-w-xl text-lg leading-[1.75] text-[#5F6368]">
                  {person.story}
                </p>
                <Link
                  href={person.href}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
                  style={{ color: RED }}
                >
                  Read Interview
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
