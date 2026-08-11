"use client";

import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { contactTrustStats } from "@/lib/contact-data";

export function ContactFinalCta() {
  return (
    <section className="section-space relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          loading="lazy"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#12080a]/82" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,14,22,0.55),transparent_60%)]" />
      </div>

      <div className="container-site relative">
        <div className="container-content text-center">
          <FadeIn>
            <p className="text-sm font-semibold tracking-[0.22em] text-secondary uppercase">
              Stay Connected
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,5vw,3.5rem)] text-white text-balance">
              Let&apos;s Build the Future Together
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/65">
              Whether you are exploring partnerships, investments, or career
              opportunities — our team is ready to begin the conversation.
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
            </div>

            <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              {contactTrustStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <p className="font-[family-name:var(--font-playfair)] text-3xl text-secondary md:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium tracking-[0.16em] text-white/55 uppercase">
                      {stat.label}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
