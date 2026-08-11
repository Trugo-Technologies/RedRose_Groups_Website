"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutExpansion } from "@/lib/about-data";

export function AboutExpansion() {
  return (
    <section className="section-space bg-surface">
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            eyebrow="Business Expansion"
            title="Divisions that define the Group"
            description="Over three decades, Red Rose Group has built leading companies across six business sectors — and continues to give back through RR Charitable Trust."
            className="mb-8 md:mb-10"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {aboutExpansion.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.04}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-bg-warm shadow-[var(--shadow-soft)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:gap-3"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
