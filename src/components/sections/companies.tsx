"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { featuredCompanies } from "@/lib/data";

export function Companies() {
  return (
    <section id="companies" className="section-space bg-bg-cream">
      <div className="container-site">
        <div className="container-content">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Featured Companies"
              title="Companies that carry the Red Rose standard"
              description="Operating businesses across spices, pan masala, realty, lighting, and hospitality — united by quality and trust."
            />
            <Button asChild variant="soft" className="shrink-0 self-start lg:self-auto">
              <Link href="/companies">
                View All Companies
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </Button>
          </div>

          <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {featuredCompanies.map((company, index) => (
              <FadeIn key={company.name} delay={index * 0.04} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-[var(--shadow-soft)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
                    <Image
                      src={company.image}
                      alt={company.name}
                      fill
                      className="object-cover transition duration-300 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-lg">
                      <Image
                        src={company.logo}
                        alt=""
                        width={36}
                        height={36}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                      {company.industry}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-xl">
                      {company.name}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-[0.95rem] leading-[1.7] text-text-secondary">
                      {company.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {company.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-text-secondary"
                        >
                          <span
                            aria-hidden
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={company.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary transition duration-300 group-hover:gap-3"
                    >
                      Visit Website
                      <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                    </a>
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
