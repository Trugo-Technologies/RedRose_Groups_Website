"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { trustedBrandLogos } from "@/lib/data";

export function OurBrands() {
  return (
    <section
      className="section-space bg-bg-cream"
      aria-labelledby="our-brands-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="our-brands-heading"
            eyebrow="Our Brands"
            title="Trusted Names Across the Group"
            description="Each brand represents a distinct craft within the Red Rose portfolio — united by quality and customer trust."
            align="center"
            className="mb-10 md:mb-12"
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
            {trustedBrandLogos.map((brand, index) => (
              <FadeIn key={brand.name} delay={index * 0.03}>
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${brand.name}`}
                  className="group flex aspect-[5/4] items-center justify-center rounded-[1.15rem] border border-[#E8E0D6] bg-[#FFFCFA] px-5 py-6 shadow-[var(--shadow-soft)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                >
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={140}
                    height={64}
                    className="max-h-12 w-auto object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-14"
                  />
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
