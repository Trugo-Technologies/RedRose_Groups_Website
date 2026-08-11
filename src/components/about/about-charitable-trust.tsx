"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutCharitableTrust } from "@/lib/about-data";

export function AboutCharitableTrust() {
  return (
    <section className="section-space bg-bg-care">
      <div className="container-site">
        <div className="container-content grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="relative overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)] lg:col-span-5">
            <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={aboutCharitableTrust.image}
                alt="RR Charitable Trust community initiatives"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={aboutCharitableTrust.eyebrow}
              title={aboutCharitableTrust.title}
            />
            <div className="mt-6 space-y-5">
              {aboutCharitableTrust.paragraphs.map((paragraph) => (
                <FadeIn key={paragraph.slice(0, 28)}>
                  <p className="text-[1.05rem] leading-[1.8] text-text-secondary">
                    {paragraph}
                  </p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.1} className="mt-7 flex flex-wrap gap-2.5">
              {aboutCharitableTrust.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-text-primary"
                >
                  {pillar}
                </span>
              ))}
            </FadeIn>

            <FadeIn delay={0.15} className="mt-8">
              <Button asChild variant="soft">
                <Link href="/companies#rr-trust">
                  Learn More About the Trust
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
