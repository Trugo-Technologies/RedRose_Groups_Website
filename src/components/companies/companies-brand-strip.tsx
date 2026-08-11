"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { groupPortfolioCompanies } from "@/lib/companies-data";

export function CompaniesBrandStrip() {
  return (
    <section
      className="section-space bg-surface"
      aria-labelledby="explore-brands-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="explore-brands-heading"
            eyebrow="Explore Our Brands"
            title="One group. Many trusted names."
            description="Quick links across the Red Rose portfolio — each brand representing a distinct market and craft."
            align="center"
            className="mb-8 md:mb-10"
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {groupPortfolioCompanies.map((company, index) => (
              <FadeIn key={company.id} delay={index * 0.03}>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col items-center justify-center rounded-[1.15rem] border border-border bg-[#12080a] px-3 py-5 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                  aria-label={`Visit ${company.name} website`}
                >
                  <div className="relative flex h-14 w-full items-center justify-center">
                    <Image
                      src={company.logo}
                      alt=""
                      width={120}
                      height={56}
                      className="max-h-14 w-auto object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-center text-[0.65rem] font-semibold tracking-[0.08em] text-white/60 uppercase transition group-hover:text-white/85">
                    {company.name}
                  </p>
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
