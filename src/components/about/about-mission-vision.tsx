"use client";

import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutMissionVision } from "@/lib/about-data";

export function AboutMissionVision() {
  return (
    <section className="section-space bg-surface">
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            eyebrow="Purpose & Principles"
            title="Mission, Vision & Core Values"
            description="The principles that guide every Red Rose enterprise — from manufacturing floors to community programmes."
            className="mb-8"
          />

          <div className="grid gap-5 md:grid-cols-2">
            <FadeIn className="rounded-[1.25rem] border border-border bg-bg-warm p-6 md:p-8">
              <h3 className="font-sans text-sm font-semibold tracking-[0.16em] text-primary uppercase">
                Mission
              </h3>
              <p className="mt-4 text-[1.05rem] leading-[1.8] text-text-secondary">
                {aboutMissionVision.mission}
              </p>
            </FadeIn>
            <FadeIn delay={0.06} className="rounded-[1.25rem] border border-border bg-bg-warm p-6 md:p-8">
              <h3 className="font-sans text-sm font-semibold tracking-[0.16em] text-primary uppercase">
                Vision
              </h3>
              <p className="mt-4 text-[1.05rem] leading-[1.8] text-text-secondary">
                {aboutMissionVision.vision}
              </p>
            </FadeIn>
          </div>

          <div className="mt-6 grid gap-5 border-t border-border pt-8 sm:grid-cols-3">
            {aboutMissionVision.values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 0.05}>
                <h4 className="font-[family-name:var(--font-playfair)] text-xl">
                  {value.title}
                </h4>
                <p className="mt-2 text-[0.95rem] leading-[1.7] text-text-secondary">
                  {value.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
