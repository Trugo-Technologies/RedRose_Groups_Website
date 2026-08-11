"use client";

import Link from "next/link";
import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import {
  groupPortfolioCategories,
  groupPortfolioStats,
} from "@/lib/companies-data";

function slugCategory(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function CompaniesIntro() {
  return (
    <section className="section-space bg-bg-warm">
      <div className="container-site">
        <div className="container-content">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Our Group of Companies"
                title="A diversified portfolio built on one standard of excellence"
                description="Red Rose Group operates across consumer brands, real estate, hospitality, healthcare, lighting, and social impact — each company with its own craft, united by quality and trust."
              />
            </div>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-[var(--shadow-soft)] md:p-7">
                <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
                  Business Categories
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link
                    href="#flagship"
                    className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-sm font-medium text-primary transition duration-300 hover:-translate-y-0.5"
                  >
                    Flagship
                  </Link>
                  {groupPortfolioCategories.map((category) => (
                    <Link
                      key={category}
                      href={`#${slugCategory(category)}`}
                      className="rounded-full border border-border bg-[#FAFAFA] px-3.5 py-2 text-sm font-medium text-text-secondary transition duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:text-primary"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {groupPortfolioStats.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.05}>
                <div className="rounded-[1.25rem] border border-border bg-surface px-4 py-6 text-center shadow-[var(--shadow-soft)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  {stat.value === null ? (
                    <>
                      <p className="font-[family-name:var(--font-playfair)] text-3xl text-primary md:text-4xl">
                        {stat.display}
                      </p>
                      <p className="mt-2 text-sm font-medium tracking-wide text-text-secondary uppercase">
                        {stat.label}
                      </p>
                    </>
                  ) : (
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
