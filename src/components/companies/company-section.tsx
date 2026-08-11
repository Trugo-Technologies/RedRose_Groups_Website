"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import type { CompanyProfile } from "@/lib/companies-data";
import { cn } from "@/lib/utils";

function CompanyMeta({ company }: { company: CompanyProfile }) {
  return (
    <>
      <span className="inline-flex rounded-full bg-primary/8 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
        {company.category}
      </span>
      <h2
        id={`${company.id}-heading`}
        className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] font-bold"
      >
        {company.name}
      </h2>
      <p className="mt-5 text-lg leading-[1.8] text-text-secondary">
        {company.description}
      </p>
    </>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-[1.8]">
          <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Check className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          </span>
          <span className="text-text-primary">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function VisitWebsite({ website }: { website: string }) {
  return (
    <div className="mt-9">
      <Button asChild>
        <Link href={website} target="_blank" rel="noreferrer">
          Visit Website
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
        </Link>
      </Button>
    </div>
  );
}

function HeroImage({
  company,
  className,
}: {
  company: CompanyProfile;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[1.25rem] shadow-[var(--shadow-soft)]",
        className
      )}
    >
      <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
        <Image
          src={company.heroImage}
          alt={`${company.name} — ${company.category}`}
          fill
          loading="lazy"
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent opacity-80 transition duration-300 group-hover:opacity-90" />
        <div className="absolute bottom-5 left-5 flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary font-[family-name:var(--font-playfair)] text-lg font-bold text-white">
            {company.logo}
          </span>
          <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md ring-1 ring-white/25">
            {company.category}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CompanySection({
  company,
  index,
}: {
  company: CompanyProfile;
  index: number;
}) {
  const imageLeft = index % 2 === 0;

  return (
    <section
      id={company.id}
      className="scroll-mt-28"
      aria-labelledby={`${company.id}-heading`}
    >
      <div className="company-shell">
        <div
          className={cn(
            "grid items-center gap-10 lg:grid-cols-12 lg:gap-14",
            !imageLeft && "lg:[&>*:first-child]:order-2"
          )}
        >
          <FadeIn
            direction={imageLeft ? "left" : "right"}
            className="lg:col-span-6"
          >
            <HeroImage company={company} />
          </FadeIn>
          <FadeIn
            direction={imageLeft ? "right" : "left"}
            delay={0.08}
            className="lg:col-span-6"
          >
            <CompanyMeta company={company} />
            <Highlights items={company.highlights} />
            <VisitWebsite website={company.website} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
