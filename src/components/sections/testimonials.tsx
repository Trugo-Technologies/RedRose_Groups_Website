"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { testimonials } from "@/lib/data";

const BURGUNDY = "#8E1C24";

function TestimonialCard({
  item,
}: {
  item: (typeof testimonials)[number];
}) {
  return (
    <article className="flex h-full min-h-[22rem] w-[min(85vw,340px)] shrink-0 flex-col rounded-[1.5rem] border border-[#E8E0D6] bg-white p-7 shadow-[0_10px_30px_rgba(40,24,16,0.05)] md:w-[360px] md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div
          className="flex items-center gap-1"
          style={{ color: BURGUNDY }}
          aria-label={`${item.rating} out of 5 stars`}
        >
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} />
          ))}
        </div>
        {item.logo ? (
          <div className="relative h-8 w-8 shrink-0 opacity-45">
            <Image
              src={item.logo}
              alt=""
              fill
              className="object-contain"
              sizes="32px"
            />
          </div>
        ) : null}
      </div>

      <blockquote className="mt-5 flex-1 font-[family-name:var(--font-playfair)] text-[1.1rem] leading-[1.7] text-[#1E1E1E] md:text-[1.15rem]">
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      <div className="mt-7 flex items-center gap-3.5 border-t border-[#E8E0D6] pt-6">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#E8E0D6]">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>
        <div className="min-w-0 flex-1 leading-snug">
          <p className="truncate font-semibold text-[#1E1E1E]">{item.name}</p>
          <p className="mt-1 truncate text-sm text-[#6B7280]">
            {item.designation}
          </p>
          <p className="mt-1 truncate text-sm font-medium text-[#8E1C24]/90">
            {item.company}
            <span className="font-normal text-[#6B7280]"> · {item.city}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  // Duplicate for seamless infinite loop
  const track = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="section-space relative overflow-hidden bg-[#F8F4ED]"
      aria-labelledby="testimonials-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(142,28,36,0.04),transparent_50%)]"
      />

      <div className="container-site relative">
        <div className="container-content">
          <div className="mb-12 md:mb-14">
            <SectionHeader
              titleId="testimonials-heading"
              eyebrow="Client Voices"
              title="What Our Partners Say"
              description="Trusted relationships built through quality, reliability, and long-term partnerships."
              className="mb-0 max-w-2xl"
            />
          </div>
        </div>
      </div>

      <FadeIn>
        <div className="group/marquee relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F8F4ED] to-transparent md:w-20"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F8F4ED] to-transparent md:w-20"
          />

          <div className="overflow-hidden">
            <div className="flex w-max gap-5 py-1 animate-voices-marquee group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
              {track.map((item, index) => (
                <TestimonialCard
                  key={`${item.name}-${index}`}
                  item={item}
                />
              ))}
            </div>
          </div>
        </div>
      </FadeIn>

      <p className="sr-only">
        Testimonials scroll continuously and pause when hovered.
      </p>
    </section>
  );
}
