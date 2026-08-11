"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import {
  groupPortfolioCategories,
  groupPortfolioCompanies,
  type GroupPortfolioCompany,
} from "@/lib/companies-data";
import { cn } from "@/lib/utils";

export function CompaniesPortfolio() {
  const featured = groupPortfolioCompanies.filter((c) => c.featured);
  const byCategory = groupPortfolioCategories
    .map((category) => ({
      category,
      companies: groupPortfolioCompanies.filter(
        (c) => c.category === category && !c.featured
      ),
    }))
    .filter((group) => group.companies.length > 0);

  return (
    <section
      id="companies-list"
      className="section-space bg-bg-cream"
      aria-labelledby="group-portfolio-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="group-portfolio-heading"
            eyebrow="Business Portfolio"
            title="Companies across every sector we serve"
            description="Explore the Red Rose Group by business category — flagship brands first, then the companies that complete each division."
            className="mb-10 md:mb-12"
          />

          {/* Flagship */}
          <div id="flagship" className="mb-14 scroll-mt-28">
            <div className="mb-5 flex items-end gap-4">
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-[1.75rem]">
                Flagship Companies
              </h3>
              <span aria-hidden className="mb-2 hidden h-px flex-1 bg-border sm:block" />
            </div>
            <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
              {featured.map((company, index) => (
                <PortfolioCard
                  key={company.id}
                  company={company}
                  index={index}
                  featured
                />
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-14">
            {byCategory.map((group) => (
              <div key={group.category} id={slugCategory(group.category)}>
                <div className="mb-5 flex items-end gap-4">
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-[1.75rem]">
                    {group.category}
                  </h3>
                  <span
                    aria-hidden
                    className="mb-2 hidden h-px flex-1 bg-border sm:block"
                  />
                  <span className="mb-1 text-xs font-semibold tracking-[0.14em] text-text-secondary uppercase">
                    {group.companies.length}{" "}
                    {group.companies.length === 1 ? "company" : "companies"}
                  </span>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.companies.map((company, index) => (
                    <PortfolioCard
                      key={company.id}
                      company={company}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function slugCategory(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function PortfolioCard({
  company,
  index,
  featured = false,
}: {
  company: GroupPortfolioCompany;
  index: number;
  featured?: boolean;
}) {
  return (
    <FadeIn delay={index * 0.05} className="h-full">
      <article
        id={company.id}
        className={cn(
          "group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={company.image}
            alt={`${company.name} — ${company.category}`}
            fill
            className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent" />

          <span
            className="absolute top-4 left-4 rounded-full px-3 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm"
            style={{ backgroundColor: `${company.accent}E6` }}
          >
            {company.category}
          </span>

          <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-[#12080a] p-1 shadow-lg transition duration-300 ease-out group-hover:-translate-y-1 sm:h-14 sm:w-14">
            <Image
              src={company.logo}
              alt=""
              width={56}
              height={56}
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3
            className={cn(
              "font-[family-name:var(--font-playfair)] leading-snug",
              featured ? "text-2xl" : "text-xl"
            )}
          >
            {company.name}
          </h3>
          <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-text-secondary uppercase">
            {company.category}
          </p>
          <p className="mt-3 line-clamp-2 text-[0.95rem] leading-[1.65] text-text-secondary">
            {company.description}
          </p>

          <a
            href={company.website}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex translate-y-1 items-center gap-2 pt-5 text-sm font-semibold text-primary opacity-90 transition duration-300 ease-out group-hover:translate-y-0 group-hover:gap-3 group-hover:opacity-100"
          >
            Visit Website
            <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>

        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition duration-300 ease-out group-hover:scale-x-100"
          style={{ backgroundColor: company.accent }}
        />
      </article>
    </FadeIn>
  );
}
