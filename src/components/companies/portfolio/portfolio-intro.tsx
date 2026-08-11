"use client";

import { FadeIn } from "@/components/ui/fade-in";
import { Counter } from "@/components/ui/counter";
import { portfolioNavItems } from "@/lib/companies-data";

export function PortfolioIntro() {
  return (
    <section
      id="portfolio-intro"
      className="section-space bg-[#F8F4ED]"
      aria-labelledby="portfolio-intro-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="lg:col-span-6">
              <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
                The Group
              </p>
              <h2
                id="portfolio-intro-heading"
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] text-[#1E1E1E] text-balance"
              >
                One vision.
                <br />
                <span className="text-primary">Seven industries.</span>
                <br />
                Endless possibility.
              </h2>
            </FadeIn>

            <FadeIn delay={0.12} className="lg:col-span-6">
              <p className="max-w-xl text-lg leading-[1.8] text-[#6B7280] lg:ml-auto">
                Red Rose Group of Companies is a diversified Indian business
                house rooted in Hyderabad. For more than four decades we have
                built trusted enterprises across consumer brands, infrastructure,
                hospitality, healthcare technology, and social development —
                united by quality, integrity, and long-term partnership.
              </p>

              <div className="mt-10 flex flex-wrap gap-10 border-t border-[#E8E0D6] pt-8 lg:justify-end">
                <div>
                  <Counter
                    value={34}
                    suffix="+"
                    valueClassName="text-primary text-3xl md:text-4xl"
                    className="text-left"
                  />
                  <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                    Years
                  </p>
                </div>
                <div>
                  <Counter
                    value={11}
                    suffix="+"
                    valueClassName="text-primary text-3xl md:text-4xl"
                    className="text-left"
                  />
                  <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                    Companies
                  </p>
                </div>
                <div>
                  <Counter
                    value={7}
                    suffix="+"
                    valueClassName="text-primary text-3xl md:text-4xl"
                    className="text-left"
                  />
                  <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                    Industries
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Inline vertical jump links — not a second navbar */}
          <FadeIn delay={0.18} className="mt-14 md:mt-16">
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
              Jump to a vertical
            </p>
            <div className="flex flex-wrap gap-2.5">
              {portfolioNavItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full border border-[#E8D5CE] bg-white px-4 py-2 text-sm font-medium text-[#1D1D1D] shadow-[0_4px_14px_rgba(40,24,16,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#A51E22]/30 hover:text-[#A51E22] hover:shadow-[0_8px_20px_rgba(165,30,34,0.1)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
