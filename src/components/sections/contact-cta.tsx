"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { assets } from "@/lib/data";

export function ContactCta() {
  return (
    <section id="contact" className="section-space relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={assets.hq}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-deep/92" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.2),transparent_60%)]" />
      </div>

      <div className="container-site relative">
        <div className="container-content text-center">
          <FadeIn>
            <p className="text-sm font-semibold tracking-[0.22em] text-secondary uppercase">
              Partner With Us
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,5vw,3.5rem)] text-white text-balance">
              Building Partnerships That Last
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-[1.8] text-white/70">
              From manufacturing and real estate to healthcare and hospitality,
              RR Group continues to create value through innovation, quality,
              and trust.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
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
