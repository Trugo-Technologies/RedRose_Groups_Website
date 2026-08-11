"use client";

import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { businessEnquiryTopics } from "@/lib/contact-data";

export function BusinessEnquiry() {
  return (
    <section className="section-space bg-bg-warm">
      <div className="container-site">
        <div className="container-content">
          <FadeIn>
            <div className="overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-12">
              <div className="p-8 md:p-10 lg:col-span-7 lg:p-12">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                  <Handshake className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] font-bold">
                  Business Enquiries
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-[1.8] text-text-secondary">
                  Looking to grow with RR Group? Our business team welcomes
                  conversations around partnerships, expansion, and long-term
                  collaboration across our companies.
                </p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {businessEnquiryTopics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full border border-border bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-text-primary"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
                <div className="mt-9">
                  <Button asChild size="lg">
                    <Link href="#enquiry-form">
                      Contact Business Team
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative min-h-[280px] bg-brand-deep lg:col-span-5">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.28),transparent_50%)]" />
                <div className="relative flex h-full flex-col justify-end p-8 text-white md:p-10">
                  <p className="text-sm font-semibold tracking-[0.18em] text-secondary uppercase">
                    Dedicated Desk
                  </p>
                  <p className="mt-4 font-[family-name:var(--font-playfair)] text-3xl leading-snug">
                    One team for growth opportunities across industries.
                  </p>
                  <a
                    href="mailto:response@rrmasala.com"
                    className="mt-6 inline-flex text-base text-white/80 transition hover:text-white"
                  >
                    response@rrmasala.com
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
