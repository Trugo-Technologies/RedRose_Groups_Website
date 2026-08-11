"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  HeartPulse,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { csrContent } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  HeartPulse,
  Utensils,
  Users,
};

export function CsrImpact() {
  return (
    <section id="csr" className="section-space bg-surface">
      <div className="container-site">
        <div className="container-content">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <FadeIn className="lg:col-span-5">
              <div className="relative aspect-[5/6] overflow-hidden rounded-[1.25rem] shadow-[var(--shadow-soft)]">
                <Image
                  src={csrContent.image}
                  alt="RR Charitable Trust community initiatives"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </FadeIn>

            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="CSR & Community Impact"
                title={csrContent.title}
                description={csrContent.description}
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {csrContent.pillars.map((pillar, index) => {
                  const Icon = iconMap[pillar.icon] ?? Users;
                  return (
                    <FadeIn key={pillar.title} delay={index * 0.04}>
                      <article className="rounded-[1.25rem] border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                        </div>
                        <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-lg">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-[1.7] text-text-secondary">
                          {pillar.description}
                        </p>
                      </article>
                    </FadeIn>
                  );
                })}
              </div>

              <FadeIn delay={0.12} className="mt-6">
                <Button asChild variant="soft">
                  <Link href="/companies#rr-trust">
                    Learn About RR Charitable Trust
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </Button>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
