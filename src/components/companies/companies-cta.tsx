"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";

export function CompaniesCta() {
  return (
    <section
      id="contact"
      className="section-space relative overflow-hidden bg-brand-deep"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.22),transparent_45%)]" />

      <div className="container-site relative">
        <div className="container-content text-center">
          <FadeIn>
            <p className="text-sm font-semibold tracking-[0.22em] text-secondary uppercase">
              Partner With RR Group
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,5vw,3.4rem)] font-bold text-white text-balance">
              Explore collaboration across our companies
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.8] text-white/75">
              From distribution and development to hospitality and healthcare —
              connect with our team to begin a conversation.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <a href="tel:+914029554000">
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                  Call Us
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="mailto:response@rrmasala.com">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  Email Us
                </a>
              </Button>
              <Button asChild size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-primary">
                <Link href="/contact">Back to Contact</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
