"use client";

import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/ui/fade-in";
import { newsImpactCounters } from "@/lib/news-data";

export function NewsCsrImpact() {
  return (
    <section
      id="csr-impact"
      className="section-space relative scroll-mt-28 overflow-hidden bg-[#2A1517]"
      aria-labelledby="csr-impact-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(165,30,34,0.35),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-[#A51E22]/20 blur-3xl"
      />

      <div className="container-site relative">
        <div className="container-content">
          <FadeIn className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="text-sm font-semibold tracking-[0.22em] text-[#E8B4B6] uppercase">
              CSR Impact
            </p>
            <h2
              id="csr-impact-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2.1rem,4.2vw,3.25rem)] text-white"
            >
              Creating Impact Beyond Business
            </h2>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {newsImpactCounters.map((item) => (
              <FadeIn key={item.label}>
                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.06] px-6 py-10 text-center backdrop-blur-sm">
                  <Counter
                    value={item.value}
                    suffix={item.suffix}
                    valueClassName="text-[clamp(2rem,3.5vw,2.75rem)] text-[#F5D0D2]"
                    className="[&_p]:text-[#F5D0D2]"
                  />
                  <p className="mt-3 text-sm font-medium tracking-wide text-white/65">
                    {item.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
