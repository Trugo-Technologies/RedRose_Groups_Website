"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";

export function AboutCta() {
  return (
    <section className="section-space bg-brand-deep">
      <div className="container-site">
        <div className="container-content text-center">
          <FadeIn>
            <h2 className="mx-auto max-w-3xl font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-white text-balance">
              Explore the companies that carry the Red Rose standard
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
              Discover our business divisions or speak with our team about
              partnerships and opportunities.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/companies">Explore Our Companies</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
