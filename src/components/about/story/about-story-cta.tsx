"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { assets } from "@/lib/data";

export function AboutStoryCta() {
  return (
    <section
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="about-cta-heading"
    >
      <div className="absolute inset-0">
        <Image
          src={assets.whoWeAre.realEstateTower}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#12080a]/78" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(142,28,36,0.32),transparent_60%)]" />
      </div>

      <div className="container-site relative z-10">
        <div className="container-content mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="text-sm font-semibold tracking-[0.22em] text-[#C9A227] uppercase">
              Continue the Journey
            </p>
            <h2
              id="about-cta-heading"
              className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.08] text-white text-balance"
            >
              Join the Next Chapter of Our Journey.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-[1.75] text-white/70">
              Partner with Red Rose Group across industries — or speak with our
              team about collaboration, opportunities, and lasting growth.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" variant="secondary">
                <Link href="/companies">
                  Explore Our Companies
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
