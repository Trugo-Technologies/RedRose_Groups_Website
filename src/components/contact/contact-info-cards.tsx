"use client";

import Link from "next/link";
import {
  Building2,
  Mail,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { contactOffices } from "@/lib/contact-data";

const iconMap: Record<string, LucideIcon> = {
  MapPin,
  Building2,
  Mail,
};

export function ContactInfoCards() {
  return (
    <section className="section-space bg-bg-warm" aria-labelledby="info-heading">
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="info-heading"
            eyebrow="Contact Information"
            title="Reach the right office, the right way"
            description="Corporate, head office, and support channels — presented clearly for faster conversations."
            align="center"
            className="mb-12"
          />

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {contactOffices.map((office, index) => {
              const Icon = iconMap[office.icon] ?? MapPin;
              return (
                <FadeIn key={office.id} delay={index * 0.06}>
                  <article className="group flex h-full flex-col rounded-[1.5rem] border border-border bg-surface p-8 shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </div>
                    <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl font-bold">
                      {office.title}
                    </h3>

                    {office.lines.length > 0 ? (
                      <address className="mt-4 not-italic text-base leading-[1.8] text-text-secondary">
                        {office.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    ) : null}

                    {"website" in office && office.website ? (
                      <div className="mt-5 space-y-4 text-base leading-[1.8]">
                        <div>
                          <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">
                            Website
                          </p>
                          <a
                            href={office.websiteHref}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-block text-text-secondary transition hover:text-primary"
                          >
                            {office.website}
                          </a>
                        </div>
                        <div>
                          <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">
                            Email
                          </p>
                          <a
                            href={office.emailHref}
                            className="mt-1 inline-block text-text-secondary transition hover:text-primary"
                          >
                            {office.email}
                          </a>
                        </div>
                        <div>
                          <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">
                            Working Hours
                          </p>
                          <p className="mt-1 text-text-secondary">
                            {office.hours}
                            <br />
                            {office.hoursDetail}
                          </p>
                        </div>
                      </div>
                    ) : null}

                    {office.phone ? (
                      <div className="mt-5">
                        <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">
                          Phone
                        </p>
                        <a
                          href={office.phoneHref ?? undefined}
                          className="mt-1 inline-block text-lg text-text-primary transition hover:text-primary"
                        >
                          {office.phone}
                        </a>
                      </div>
                    ) : null}

                    <div className="mt-auto pt-8">
                      <Button asChild variant="outline-dark" className="w-full sm:w-auto">
                        <Link
                          href={office.ctaHref}
                          target={office.ctaHref.startsWith("http") ? "_blank" : undefined}
                          rel={
                            office.ctaHref.startsWith("http")
                              ? "noreferrer"
                              : undefined
                          }
                        >
                          {office.ctaLabel}
                        </Link>
                      </Button>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
