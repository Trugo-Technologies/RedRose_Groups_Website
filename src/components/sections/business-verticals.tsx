"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { homepageBusinessDivisions } from "@/lib/data";

export function BusinessVerticals() {
  return (
    <section
      id="business"
      className="section-space bg-[#FFFCFA]"
      aria-labelledby="business-divisions-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="business-divisions-heading"
            eyebrow="Our Ecosystem"
            title="Our Business Divisions"
            description="A snapshot of our core industries — explore the full portfolio of companies and brands on our Companies page."
            className="mb-12 md:mb-14"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {homepageBusinessDivisions.map((division, index) => (
              <FadeIn key={division.id} delay={index * 0.04}>
                <Link
                  href={division.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-[#E8E0D6] bg-[#FAF7F2] shadow-[var(--shadow-soft)] transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={division.image}
                      alt=""
                      fill
                      className="object-cover transition duration-300 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col px-5 pt-5 pb-6">
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl leading-tight text-text-primary">
                      {division.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-text-secondary">
                      {division.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition duration-300 group-hover:gap-3">
                      Explore
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-12 flex justify-center md:mt-14">
            <Button asChild size="lg" variant="soft">
              <Link href="/companies">
                Explore All Companies
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
