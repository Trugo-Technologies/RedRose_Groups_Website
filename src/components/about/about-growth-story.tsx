"use client";

import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutGrowthStory } from "@/lib/about-data";

export function AboutGrowthStory() {
  return (
    <section className="section-space bg-bg-warm">
      <div className="container-site">
        <div className="container-content max-w-4xl">
          <SectionHeader
            eyebrow={aboutGrowthStory.eyebrow}
            title={aboutGrowthStory.title}
            description={aboutGrowthStory.lead}
          />
          <div className="mt-8 space-y-6 border-l-2 border-secondary/50 pl-6 md:pl-8">
            {aboutGrowthStory.paragraphs.map((paragraph, index) => (
              <FadeIn key={paragraph.slice(0, 28)} delay={index * 0.06}>
                <p className="text-[1.05rem] leading-[1.85] text-text-secondary">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
