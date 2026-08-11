"use client";

import Image from "next/image";
import { trustedLogos } from "@/lib/data";

export function TrustedCompanies() {
  const logos = [...trustedLogos, ...trustedLogos];

  return (
    <section
      id="trusted"
      className="border-y border-border bg-surface py-10 md:py-14"
      aria-label="Trusted companies"
    >
      <div className="container-site">
        <div className="container-content">
          <p className="mb-8 text-center text-sm font-semibold tracking-[0.22em] text-text-secondary uppercase">
            Trusted Across Our Portfolio
          </p>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent md:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent md:w-24" />
            <div className="marquee-track flex w-max gap-6">
              {logos.map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="group flex h-20 min-w-[220px] items-center gap-4 rounded-2xl border border-border bg-background px-4 transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <Image
                      src={logo.image}
                      alt=""
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                      sizes="48px"
                    />
                  </div>
                  <span className="font-[family-name:var(--font-playfair)] text-lg text-text-secondary transition group-hover:text-primary">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
