"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { Counter } from "@/components/ui/counter";
import {
  aboutOverview,
  aboutOverviewStats,
} from "@/lib/about-data";
import { assets } from "@/lib/data";

export function AboutStoryOverview() {
  return (
    <section
      id="about-overview"
      className="section-space bg-[#F8F4ED]"
      aria-labelledby="about-overview-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
            <FadeIn className="relative lg:col-span-5" y={36}>
              <div className="relative mx-auto max-w-md lg:mx-0 lg:max-w-none">
                <div className="absolute -top-4 -right-2 z-10 rounded-full border border-[#E8E0D6] bg-white px-5 py-3 shadow-[0_12px_32px_rgba(40,24,16,0.1)] sm:-right-4">
                  <p className="font-[family-name:var(--font-playfair)] text-2xl text-primary">
                    1980
                  </p>
                  <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                    Founded · Hyderabad
                  </p>
                </div>
                <div className="group relative overflow-hidden rounded-[1.5rem] border border-white bg-white p-2.5 shadow-[0_16px_48px_rgba(40,24,16,0.1)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                    <Image
                      src={assets.chairman}
                      alt="Syed Hameed Uddin, Chairman of Red Rose Group"
                      fill
                      className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 80vw, 40vw"
                    />
                  </div>
                </div>
                <p className="mt-5 text-center text-sm text-[#6B7280] lg:text-left">
                  <span className="font-semibold text-[#1E1E1E]">
                    Syed Hameed Uddin
                  </span>
                  {" · "}
                  Chairman
                </p>
              </div>
            </FadeIn>

            <div className="lg:col-span-7">
              <FadeIn>
                <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
                  {aboutOverview.eyebrow}
                </p>
                <h2
                  id="about-overview-heading"
                  className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] text-[#1E1E1E]"
                >
                  {aboutOverview.title}
                </h2>
              </FadeIn>

              <FadeIn delay={0.1} className="mt-8 space-y-6">
                {aboutOverview.sections.slice(0, 3).map((section) => (
                  <div key={section.heading}>
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                      {section.heading}
                    </h3>
                    <p className="mt-2 max-w-xl text-[1.05rem] leading-[1.75] text-[#6B7280]">
                      {section.body}
                    </p>
                  </div>
                ))}
              </FadeIn>

              <FadeIn delay={0.18} className="mt-12 border-t border-[#E8E0D6] pt-8">
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                  {aboutOverviewStats.map((stat) => (
                    <div key={stat.label}>
                      {stat.value >= 1900 ? (
                        <p className="font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3vw,2.25rem)] text-primary">
                          {stat.value}
                        </p>
                      ) : (
                        <Counter
                          value={stat.value}
                          suffix={stat.suffix}
                          valueClassName="text-primary text-[clamp(1.75rem,3vw,2.25rem)]"
                          className="text-left"
                        />
                      )}
                      <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#1E1E1E] uppercase">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-sm text-[#6B7280]">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
