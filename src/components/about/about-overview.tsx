"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutOverview } from "@/lib/about-data";

export function AboutOverview() {
  const [primary, ...rest] = aboutOverview.collage;

  return (
    <section className="section-space bg-surface">
      <div className="container-site">
        <div className="container-content grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] shadow-[var(--shadow-soft)]">
                  <Image
                    src={primary.src}
                    alt={primary.alt}
                    fill
                    className="object-cover object-top transition duration-300 hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 45vw, 22vw"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
                    {primary.label}
                  </span>
                </div>
                <div className="rounded-[1.25rem] bg-brand-deep p-5 text-white shadow-[var(--shadow-soft)]">
                  <p className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl">
                    1980
                  </p>
                  <p className="mt-1.5 text-sm text-white/75">
                    Established in Hyderabad
                  </p>
                </div>
              </div>
              <div className="space-y-3 pt-8">
                {rest.slice(0, 3).map((item) => (
                  <div
                    key={item.label}
                    className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] shadow-[var(--shadow-soft)]"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition duration-300 hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 45vw, 22vw"
                    />
                    <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/45 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {rest[3] ? (
              <div className="relative mt-3 aspect-[21/9] overflow-hidden rounded-[1.25rem] shadow-[var(--shadow-soft)]">
                <Image
                  src={rest[3].src}
                  alt={rest[3].alt}
                  fill
                  className="object-cover transition duration-300 hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
                  {rest[3].label}
                </span>
              </div>
            ) : null}
          </FadeIn>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={aboutOverview.eyebrow}
              title={aboutOverview.title}
            />
            <div className="mt-8 space-y-8">
              {aboutOverview.sections.map((section, index) => (
                <FadeIn key={section.heading} delay={index * 0.05}>
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl text-text-primary md:text-2xl">
                    {section.heading}
                  </h3>
                  <p className="mt-3 text-[1.05rem] leading-[1.8] text-text-secondary">
                    {section.body}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
