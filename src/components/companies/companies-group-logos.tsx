"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import {
  groupPortfolioCategories,
  groupPortfolioCompanies,
  groupPortfolioStats,
  type GroupPortfolioCompany,
} from "@/lib/companies-data";
import { cn } from "@/lib/utils";

export function CompaniesGroupLogos() {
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
      className="section-space bg-bg-cream"
      aria-labelledby="group-portfolio-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="group-portfolio-heading"
            eyebrow="Our Portfolio"
            title="Our Group Of Companies"
            description="A diversified corporate portfolio — each brand built to serve a clear market with the Red Rose standard of quality and trust."
            className="mb-8 md:mb-10"
          />

          {/* Stats */}
          <FadeIn className="mb-10 grid grid-cols-2 gap-3 rounded-[1.25rem] border border-border bg-surface p-4 shadow-[var(--shadow-soft)] sm:grid-cols-4 md:mb-14 md:gap-4 md:p-6">
            {groupPortfolioStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-bg-warm px-3 py-4 text-center md:px-4"
              >
                {stat.value === null ? (
                  <p className="font-[family-name:var(--font-playfair)] text-2xl text-primary md:text-3xl">
                    {stat.display}
                  </p>
                ) : (
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    valueClassName="text-primary text-2xl md:text-3xl"
                  />
                )}
                <p className="mt-1.5 text-[0.65rem] font-semibold tracking-[0.12em] text-text-secondary uppercase md:text-[0.7rem]">
                  {stat.label}
                </p>
              </div>
            ))}
          </FadeIn>

          {/* Featured flagship companies */}
          <div className="mb-12">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Flagship Companies
            </p>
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

          {/* Category groups */}
          <div className="space-y-12">
            {byCategory.map((group) => (
              <div key={group.category}>
                <div className="mb-5 flex items-end gap-4">
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl">
                    {group.category}
                  </h3>
                  <span
                    aria-hidden
                    className="mb-2 hidden h-px flex-1 bg-border sm:block"
                  />
                </div>
                <div
                  className={cn(
                    "grid gap-5",
                    group.companies.length === 1
                      ? "md:grid-cols-2 lg:grid-cols-3"
                      : "sm:grid-cols-2 lg:grid-cols-3"
                  )}
                >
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
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-[var(--shadow-soft)] transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]",
          featured && "lg:min-h-[28rem]"
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden",
            featured ? "aspect-[16/11]" : "aspect-[16/10]"
          )}
        >
          <Image
            src={company.image}
            alt={company.name}
            fill
            className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 33vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent" />

          {/* Category accent */}
          <span
            className="absolute top-4 left-4 rounded-full px-3 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm"
            style={{ backgroundColor: `${company.accent}E6` }}
          >
            {company.category}
          </span>

          {/* Logo lift */}
          <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-[#12080a] p-1 shadow-lg transition duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-xl sm:h-14 sm:w-14">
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

          <p
            className={cn(
              "mt-3 text-[0.95rem] leading-[1.7] text-text-secondary transition duration-300",
              "opacity-90 group-hover:opacity-100"
            )}
          >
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

        {/* Accent bar */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition duration-300 ease-out group-hover:scale-x-100"
          style={{ backgroundColor: company.accent }}
        />
      </article>
    </FadeIn>
  );
}
